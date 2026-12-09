import time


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