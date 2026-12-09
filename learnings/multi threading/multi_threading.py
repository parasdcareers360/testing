# =====================================================================
# 1. WHAT ARE CORES, THREADS, AND HOW PYTHON RUNS YOUR CODE
# =====================================================================

# CPU Core:
# Think of a CPU core as a physical worker (or a chef in a kitchen).
# If your computer has 4 cores, you have 4 workers that can do 
# 4 things at the exact same time.

# Thread:
# A thread is a line of instructions (like a to-do list or recipe).
# A CPU core picks up a thread and runs its steps one by one.

# How Python runs a program:
# When you start a Python script, it creates 1 main thread.
# That main thread runs on 1 CPU core, executing your code line by line.


# =====================================================================
# 2. HOW MULTITHREADING WORKS IN PYTHON
# =====================================================================

# What is Multithreading?
# It means creating multiple threads (multiple to-do lists) in your program
# so different tasks can be worked on concurrently.

# The Python Rule (The GIL - Global Interpreter Lock):
# In standard Python (CPython), there is a special lock called the GIL.
# The rule is: Only ONE thread can execute Python code at any single moment.
# Even if your computer has 8 CPU cores, Python will only use 1 core at a time
# to run Python code.

# So how does multithreading work if only one can run?
# They TAKE TURNS!
# Python switches between threads so fast that to human eyes, it looks 
# like they are running at the same time.


# =====================================================================
# 3. WHEN TO USE MULTITHREADING (AND WHEN NOT TO)
# =====================================================================

# GOOD for "Waiting" tasks (I/O Bound):
# Examples: Downloading files from the internet, reading files from a hard drive.
# Why it works: When Thread 1 is waiting for a download to finish, it sleeps and 
# gives up the lock. Thread 2 can run immediately!
# Result: Much faster program.

# NOT GOOD for "Heavy Math / Calculation" tasks (CPU Bound):
# Examples: Counting to 100 million, processing heavy images or video.
# Why it does not work: There is no waiting time. The threads just fight for 
# the lock and wait for their turn.
# Result: It will NOT be faster (and might even be slightly slower).


import threading
import time


# =====================================================================
# EXAMPLE 1: SIMPLEST SINGLE THREAD PROGRAM
# =====================================================================
# Here we create 1 new worker thread to run a task in the background.

def single_task():
    print("Worker thread: Task started...")
    time.sleep(1)  # Pretend we are doing some work for 1 second
    print("Worker thread: Task finished!")

print("--- Running Example 1 (Single Thread) ---")

# Step 1: Create a thread and tell it which function to run
t = threading.Thread(target=single_task)

# Step 2: Start the thread (it begins running in the background)
t.start()

# Step 3: Wait for the thread to finish before moving forward
t.join()

print("Main thread: Example 1 is done!\n")


# =====================================================================
# EXAMPLE 2: SIMPLEST MULTI-THREAD PROGRAM
# =====================================================================
# Here we create 2 worker threads to run 2 tasks at the same time.
# Without threads, two 2-second tasks take 4 seconds total (one after another).
# With threads, both run together, so total time is only ~2 seconds!

def download_data(task_name):
    print(f"Thread {task_name}: Downloading started...")
    time.sleep(2)  # Pretend we are downloading data for 2 seconds
    print(f"Thread {task_name}: Downloading finished!")

print("--- Running Example 2 (Multi-Thread) ---")
start_time = time.time()

# Step 1: Create two separate threads
# 'args' is used to pass arguments to the function (as a tuple)
thread1 = threading.Thread(target=download_data, args=("1",))
thread2 = threading.Thread(target=download_data, args=("2",))

# Step 2: Start both threads (both start working right away)
thread1.start()
thread2.start()

# Step 3: Wait for both threads to finish before moving forward
thread1.join()
thread2.join()

end_time = time.time()
print(f"Main thread: Both tasks finished in {round(end_time - start_time, 2)} seconds!\n")


# =====================================================================
# EXAMPLE 3: I/O-BOUND TASK (WAITING WORK) -> MULTITHREADING WORKS GREAT!
# =====================================================================
# Simulates downloading files from the internet or reading from disk.
# Why it works: While Thread 1 is waiting (sleeping/downloading), it pauses and 
# releases the lock. Thread 2 can run immediately!

def download_file(file_number):
    print(f"  [I/O Task {file_number}] Download started...")
    time.sleep(2)  # Simulates 2 seconds of waiting for network/disk
    print(f"  [I/O Task {file_number}] Download finished!")

print("=" * 60)
print("EXAMPLE 3: I/O-BOUND (WAITING) TASK COMPARISON")
print("=" * 60)

# 3A. Normal (Sequential - One after another without threads)
print("\n--- 3A. Normal (Without Threads) ---")
start_time = time.time()
download_file(1)
download_file(2)
normal_io_time = time.time() - start_time
print(f"Normal I/O Total Time: {round(normal_io_time, 2)} seconds")

# 3B. With Multithreading (Both threads run at the same time)
print("\n--- 3B. With Multithreading (2 Threads) ---")
start_time = time.time()
t1 = threading.Thread(target=download_file, args=(1,))
t2 = threading.Thread(target=download_file, args=(2,))

t1.start()
t2.start()

t1.join()
t2.join()
threaded_io_time = time.time() - start_time
print(f"Threaded I/O Total Time: {round(threaded_io_time, 2)} seconds")
print(f"--> RESULT: Multithreading is about {round(normal_io_time / threaded_io_time, 1)}x FASTER!\n")


# =====================================================================
# EXAMPLE 4: CPU-BOUND TASK (CALCULATION WORK) -> MULTITHREADING DOES NOT HELP!
# =====================================================================
# Heavy calculation work (counting numbers in a loop).
# Why it does not work: Because of Python's GIL, only 1 thread can run code at a time.
# There is no waiting time here, so threads must fight for the lock and take turns.

def count_numbers(task_id, n=15_000_000):
    print(f"  [CPU Task {task_id}] Counting {n:,} numbers started...")
    total = 0
    for _ in range(n):
        total += 1
    print(f"  [CPU Task {task_id}] Counting finished!")

print("=" * 60)
print("EXAMPLE 4: CPU-BOUND (CALCULATION) TASK COMPARISON")
print("=" * 60)

# 4A. Normal (Sequential - One after another without threads)
print("\n--- 4A. Normal (Without Threads) ---")
start_time = time.time()
count_numbers(1)
count_numbers(2)
normal_cpu_time = time.time() - start_time
print(f"Normal CPU Total Time: {round(normal_cpu_time, 2)} seconds")

# 4B. With Multithreading (2 Threads)
print("\n--- 4B. With Multithreading (2 Threads) ---")
start_time = time.time()
t1 = threading.Thread(target=count_numbers, args=(1,))
t2 = threading.Thread(target=count_numbers, args=(2,))

t1.start()
t2.start()

t1.join()
t2.join()
threaded_cpu_time = time.time() - start_time
print(f"Threaded CPU Total Time: {round(threaded_cpu_time, 2)} seconds")
print(f"--> RESULT: Multithreading did NOT make it faster (it takes about the same or slightly longer due to the GIL and thread switching)!\n")
