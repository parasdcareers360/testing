

def prefix_sum(arr):
    """
    Build a prefix sum array with a leading 0 sentinel.

    prefix[i] = sum of arr[0..i-1]  (prefix[0] == 0)

    This is the shape to reach for by default: it makes range queries
    branch-free (see range_sum below).
    """
    n = len(arr)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + arr[i]
    return prefix


def range_sum(prefix, l, r):
    """O(1) sum of the original array's elements from index l to r inclusive."""
    return prefix[r + 1] - prefix[l]


a = [0, 1,2,3,4]

prefix_sum_arr = prefix_sum(a)
print(prefix_sum_arr)

sum_range = range_sum(prefix_sum_arr, 0,3)
print(sum_range)