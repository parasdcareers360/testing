"""
=============================================================================
Concurrency & Parallelism in Python: From Single-Thread to Multiprocessing
=============================================================================

KEY CONCEPTS TO UNDERSTAND:

1. GIL (Global Interpreter Lock):
   - A mutex (lock) in CPython that allows only ONE thread to execute Python
     bytecode at any given moment, even on multi-core processors.
   - CPU-bound tasks in standard multithreading DO NOT run in parallel because of
     the GIL. In fact, multithreading for CPU-heavy tasks can be slower due to
     thread-switching overhead!
   - I/O-bound tasks (network, disk, time.sleep, database) RELEASE the GIL while
     waiting, so multithreading and asyncio provide huge speedups for I/O.

2. Paradigm Comparison:
   +--------------------+-----------------------+---------------------+-------------------+
   | Paradigm           | Mechanism             | Concurrency Type    | Best Used For     |
   +--------------------+-----------------------+---------------------+-------------------+
   | Single-Thread      | 1 OS thread           | Sequential          | Simple scripts    |
   | Multithreading     | Multiple OS threads   | Preemptive (CPython | I/O-bound tasks   |
   |                    | (shared memory)       | limited by GIL)     | (web, API, files) |
   | Asyncio            | 1 thread, Event Loop  | Cooperative         | High-concurrency  |
   |                    | (coroutines)          | (no GIL switching)  | network I/O       |
   | Multiprocessing    | Separate OS processes | True Parallelism    | CPU-bound tasks   |
   |                    | (own Python memory)   | (bypasses GIL)      | (math, ML, crunch)|
   +--------------------+-----------------------+---------------------+-------------------+
"""

import asyncio
import multiprocessing
import os
import threading
import time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor


# =============================================================================
# Helper Utilities
# =============================================================================

def print_header(title: str) -> None:
    print("\n" + "=" * 70)
    print(f" {title}")
    print("=" * 70)


# =============================================================================
# 1. Single Thread (Sequential Baseline)
# =============================================================================
# Everything runs one after another on the main thread.

def single_thread_demo():
    print_header("1. SINGLE THREAD (Sequential)")

    def task(task_id: int):
        print(f"  [Task {task_id}] starting on thread: {threading.current_thread().name} (PID: {os.getpid()})")
        time.sleep(1)  # Simulating 1 second of work
        print(f"  [Task {task_id}] finished")

    start = time.perf_counter()
    for i in range(1, 4):
        task(i)
    elapsed = time.perf_counter() - start

    print(f"\n=> Total time (3 tasks of 1s sequentially): {elapsed:.2f} seconds")
    print("   (Expected ~3.0s: each task waits for previous to finish)")


# =============================================================================
# 2. Multi-Threading (threading module)
# =============================================================================
# Multiple OS threads within the SAME process.
# Shares memory space directly.
# GIL is released during I/O operations (like time.sleep, socket read/write).

def multi_threading_demo():
    print_header("2. MULTI-THREADING (threading.Thread)")

    def io_task(task_id: int):
        print(f"  [Thread {task_id}] started on {threading.current_thread().name} (PID: {os.getpid()})")
        time.sleep(1)  # Releases GIL while sleeping!
        print(f"  [Thread {task_id}] done")

    threads = []
    start = time.perf_counter()

    for i in range(1, 4):
        t = threading.Thread(target=io_task, args=(i,), name=f"Worker-{i}")
        threads.append(t)
        t.start()

    for t in threads:
        t.join()  # Wait for thread to finish

    elapsed = time.perf_counter() - start
    print(f"\n=> Total time (3 threads): {elapsed:.2f} seconds")
    print("   (Expected ~1.0s: threads run concurrently because time.sleep releases the GIL!)")


# =============================================================================
# 3. Asynchronous Programming (asyncio)
# =============================================================================
# Single-thread, single-process cooperative multitasking via an Event Loop.
# No OS thread-switching overhead.
# Coroutines pause using `await` when waiting on I/O, allowing other tasks to run.

async def async_demo():
    print_header("3. ASYNCHRONOUS (asyncio - Single Thread, Event Loop)")

    async def async_task(task_id: int):
        print(f"  [Async Task {task_id}] started on thread: {threading.current_thread().name}")
        await asyncio.sleep(1)  # Cooperatively yields control back to event loop!
        print(f"  [Async Task {task_id}] done")

    start = time.perf_counter()
    # Schedule all 3 coroutines concurrently on the single event loop
    await asyncio.gather(
        async_task(1),
        async_task(2),
        async_task(3),
    )
    elapsed = time.perf_counter() - start

    print(f"\n=> Total time (3 async tasks): {elapsed:.2f} seconds")
    print("   (Expected ~1.0s: 1 single thread handles all 3 tasks via cooperative yielding!)")


# =============================================================================
# 4. Multi-Processing (multiprocessing module)
# =============================================================================
# Spawns separate OS processes, each with its OWN Python interpreter and OWN GIL!
# Bypasses the GIL entirely.
# True parallelism across multiple CPU cores.

def _mp_worker(task_id: int):
    # Top-level helper function so it can be pickled across processes
    print(f"  [Process Task {task_id}] running on PID: {os.getpid()} (Parent PID: {os.getppid()})")
    time.sleep(1)
    print(f"  [Process Task {task_id}] completed on PID: {os.getpid()}")

def multi_processing_demo():
    print_header("4. MULTI-PROCESSING (multiprocessing.Process)")

    processes = []
    start = time.perf_counter()

    for i in range(1, 4):
        p = multiprocessing.Process(target=_mp_worker, args=(i,))
        processes.append(p)
        p.start()

    for p in processes:
        p.join()

    elapsed = time.perf_counter() - start
    print(f"\n=> Total time (3 processes): {elapsed:.2f} seconds")
    print(f"   (Main process PID: {os.getpid()})")
    print("   (Notice each worker has a DIFFERENT PID and its own memory space!)")


# =============================================================================
# 5. DEMYSTIFYING THE GIL: CPU-Bound Experiment
# =============================================================================
# The definitive test:
# A purely CPU-bound calculation (counting down from 40,000,000).
# Watch how Multi-threading DOES NOT speed it up, but Multi-processing DOES!

def cpu_heavy_countdown(n: int) -> int:
    """Pure CPU-bound work (running Python bytecode continuously)."""
    while n > 0:
        n -= 1
    return n

def gil_cpu_bound_experiment():
    print_header("5. GIL IN ACTION: CPU-BOUND BENCHMARK")
    print("Task: Count down from 40,000,000 twice (Total 80,000,000 iterations)")

    work_amount = 40_000_000

    # --- A) Single-Threaded Sequential ---
    print("\n--- Running Single-Thread (Sequential) ---")
    start = time.perf_counter()
    cpu_heavy_countdown(work_amount)
    cpu_heavy_countdown(work_amount)
    seq_time = time.perf_counter() - start
    print(f"Single-Thread Time : {seq_time:.3f} s")

    # --- B) Multi-Threaded (2 Threads) ---
    print("\n--- Running Multi-Thread (2 Threads) ---")
    start = time.perf_counter()
    t1 = threading.Thread(target=cpu_heavy_countdown, args=(work_amount,))
    t2 = threading.Thread(target=cpu_heavy_countdown, args=(work_amount,))
    t1.start()
    t2.start()
    t1.join()
    t2.join()
    thread_time = time.perf_counter() - start
    print(f"Multi-Thread Time  : {thread_time:.3f} s")
    print(f"Speedup vs Single-Thread: {seq_time / thread_time:.2f}x (Expect ~1.0x or slower!)")
    print("  -> WHY? The GIL prevents both threads from executing Python bytecode at")
    print("     the same time. The OS constantly switches between them, adding overhead!")

    # --- C) Multi-Processing (2 Processes) ---
    print("\n--- Running Multi-Process (2 Processes) ---")
    start = time.perf_counter()
    p1 = multiprocessing.Process(target=cpu_heavy_countdown, args=(work_amount,))
    p2 = multiprocessing.Process(target=cpu_heavy_countdown, args=(work_amount,))
    p1.start()
    p2.start()
    p1.join()
    p2.join()
    proc_time = time.perf_counter() - start
    print(f"Multi-Process Time : {proc_time:.3f} s")
    print(f"Speedup vs Single-Thread: {seq_time / proc_time:.2f}x (Expect ~1.5x - 2.0x!)")
    print("  -> WHY? Each process has its OWN Python interpreter and its OWN GIL.")
    print("     They execute on separate physical CPU cores simultaneously!")


# =============================================================================
# 6. DEMYSTIFYING THE GIL: I/O-Bound Experiment
# =============================================================================
# A simulated I/O task (waiting 1 second per request, 4 requests).
# Watch how both Multi-threading and Asyncio excel because I/O releases the GIL!

def gil_io_bound_experiment():
    print_header("6. I/O-BOUND BENCHMARK (GIL Released During I/O)")
    print("Task: Perform 4 I/O operations (simulating network requests of 1s each)")

    total_requests = 4

    # --- A) Sequential ---
    print("\n--- Running Sequential (Single Thread) ---")
    start = time.perf_counter()
    for _ in range(total_requests):
        time.sleep(1)
    seq_time = time.perf_counter() - start
    print(f"Sequential Time   : {seq_time:.3f} s (Expected ~4.0s)")

    # --- B) Multi-Threaded ---
    print("\n--- Running Multi-Threaded ---")
    start = time.perf_counter()
    with ThreadPoolExecutor(max_workers=total_requests) as executor:
        executor.map(time.sleep, [1] * total_requests)
    thread_time = time.perf_counter() - start
    print(f"Multi-Thread Time : {thread_time:.3f} s (Expected ~1.0s)")

    # --- C) Asyncio ---
    print("\n--- Running Asyncio (Single Thread Event Loop) ---")
    async def run_async_io():
        await asyncio.gather(*(asyncio.sleep(1) for _ in range(total_requests)))

    start = time.perf_counter()
    asyncio.run(run_async_io())
    async_time = time.perf_counter() - start
    print(f"Asyncio Time      : {async_time:.3f} s (Expected ~1.0s)")

    print("\n  -> KEY TAKEAWAY:")
    print("     For I/O tasks, Multithreading and Asyncio are both fast because")
    print("     I/O operations release the GIL while waiting for data.")
    print("     Asyncio achieves this without the OS thread creation overhead!")


# =============================================================================
# Main Entry Point
# =============================================================================

if __name__ == "__main__":
    print("\n" + "#" * 70)
    print(" PYTHON CONCURRENCY & GIL COMPREHENSIVE PLAYGROUND")
    print(f" System CPU Cores available: {os.cpu_count()}")
    print("#" * 70)

    # 1. Single Thread
    single_thread_demo()

    # 2. Multi-Thread
    multi_threading_demo()

    # 3. Asynchronous Thread / Event Loop
    asyncio.run(async_demo())

    # 4. Multi-Processing
    multi_processing_demo()

    # 5. CPU-Bound GIL Experiment
    gil_cpu_bound_experiment()

    # 6. I/O-Bound GIL Experiment
    gil_io_bound_experiment()

    print("\n" + "=" * 70)
    print(" ALL DEMOS COMPLETED SUCCESSFULLY!")
    print("=" * 70 + "\n")

