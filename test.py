def maximumSubArray(arr: list[int], k:int)-> int:
    if len(arr)<1:
        return "Invalid Input!"
    
    # sliding window of size k

    left = 0
    right = k-1

    maximum_sum = 0

    while right<len(arr):
        sum_window = sum(arr[left:right+1])
        if sum_window>maximum_sum:
            maximum_sum=sum_window

        right+=1
        left+=1

    return maximum_sum


sol = maximumSubArray([1,2,3,4,5],2)

print(sol)





# Question
# Write a code solution for the situation described below.
# Code
# Instructions
# Write a code to find the “kth” largest element in an unsorted list.

# Input: arr = [3, 2, 1, 5, 6, 4], k = 2 → Output: 5



# 1. sort the array
# 2. return the array[-kth]

# def KthLargestElement(arr: list)-> int:
    




# sorting algorithm

def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:  # early exit: no swaps means sorted
            break
    return arr