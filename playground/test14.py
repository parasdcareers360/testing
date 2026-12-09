class Solution:
    def thirdMax(self, nums: list[int]) -> int:
        '''
        1. if len of nums < 1 return invalid input
        2. if len of nums < 3 return maximum of nums
        3. if len of nums > 3 
            a. variables -- first, second , third = -inf
            b. loop through the nums
            c. ignore duplicates i.ee last element is same as current pos element
            d. if current pos element is greater then third, shift first to second , second to third, third to current pos
            d. elif current pos element is greater then second , shift first to second , second to current position
            f. elif current pos element is greater then first , shift first to current position 
        '''
        if len(nums)<1:
            return "Invalid Input!"
        
        if len(nums)<3:
            return max(nums)
        
        first = second = third = float("-inf")
        seen = set()

        for item in nums:
            if item in seen:
                continue
            seen.add(item)

            if item>first:
                # The old first must move to second before first is replaced;
                # assigning second = third here overwrites the old second and
                # leaves third as -inf, so this example incorrectly returns 3.
                third = second
                second = first
                first = item
            elif item>second:
                third = second
                second = item
            elif item>third:
                third = item
        
        if third == float("-inf"):
            return first
        
        return third


a = [2,2,3,1]


print(Solution().thirdMax(a))


# first = second = third = float("-inf")
# print(first)  # -inf


























# # class Solution:
# #     def thirdMax(self, nums: list[int]) -> int:
# #         '''
# #         1. if len of nums < 1 return invalid input
# #         2. if len of nums < 3 return maximum of nums
# #         3. if len of nums > 3 
# #             a. variables -- first, second , third = -inf
# #             b. loop through the nums
# #             c. ignore duplicates i.ee last element is same as current pos element
# #             d. if current pos element is greater then third, shift first to second , second to third, third to current pos
# #             d. elif current pos element is greater then second , shift first to second , second to current position
# #             f. elif current pos element is greater then first , shift first to current position 
# #         '''
# #         if len(nums)<1:
# #             return "Invalid Input!"
        
# #         if len(nums)<3:
# #             return max(nums)

# #         nums.sort()
# #         nums = list(set(nums))
# #         reversed(nums)
# #         print(nums)
# #         return nums[2] if nums[2] else max(nums)


# # nums =[1,2]
# # a = Solution().thirdMax(nums)

# # print(a)

# # # `sort()` changes `nums` in place and returns `None`; assigning that result
# # # makes `nums` become `None`, so `list(set(nums))` raises a TypeError.
# # # nums.sort()
# # # nums = list(set(nums))

# # # first = second =third = float("-inf")
# # # print(nums)



# class Solution:
#     def thirdMax(self, nums: list[int]) -> int:
#         '''
#         Imagine you're judging a race and you only have 3 podium spots: 🥇 🥈 🥉. Each runner comes in one at a time:

# - If the runner ties someone already on the podium, ignore them (that's the "distinct" rule).
# - If they beat 🥇, everyone moves down: 🥇 → 🥈, 🥈 → 🥉, and the old 🥉 falls off.
# - If they beat only 🥈, then 🥈 → 🥉 and the new runner takes 🥈.
# - If they beat only 🥉, they replace 🥉.
# - Otherwise they don't place.

# That's the whole algorithm: one pass with three variables.

# Dry run with [2, 2, 3, 1]

# ┌───────┬─────────────────────────┬───────┬────────┬───────┐
# │  num  │         Action          │ first │ second │ third │
# ├───────┼─────────────────────────┼───────┼────────┼───────┤
# │ start │                         │ empty │ empty  │ empty │
# ├───────┼─────────────────────────┼───────┼────────┼───────┤
# │ 2     │ beats first             │ 2     │ empty  │ empty │
# ├───────┼─────────────────────────┼───────┼────────┼───────┤
# │ 2     │ duplicate, skip         │ 2     │ empty  │ empty │
# ├───────┼─────────────────────────┼───────┼────────┼───────┤
# │ 3     │ beats first, shift down │ 3     │ 2      │ empty │
# ├───────┼─────────────────────────┼───────┼────────┼───────┤
# │ 1     │ beats only third        │ 3     │ 2      │ 1     │
# └───────┴─────────────────────────┴───────┴────────┴───────┘

# third exists, so return 1 ✅

#         '''
#         if len(nums)<1:
#             return "Invalid Input!"
        
#         if len(nums)<3:
#             return max(nums)

#         first = second = third = float("-inf")

#         for i in range(len(nums)):
#             if i>0 and nums[i]==nums[i-1]:
#                 continue

#             if nums[i]>first:
#                 first = nums[i]
#             el



# nums =[1,2]
# a = Solution().thirdMax(nums)

# print(a)

# # `sort()` changes `nums` in place and returns `None`; assigning that result
# # makes `nums` become `None`, so `list(set(nums))` raises a TypeError.
# # nums.sort()
# # nums = list(set(nums))

# # first = second =third = float("-inf")
# # print(nums)