
class ListNode(object):
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class Solution(object):
    def addTwoNumbers(self, l1, l2):
        s = ListNode(0)
        ptr = s
        c = 0

        while l1 or l2 or c:

            if l1:
                c += l1.val
                l1 = l1.next

            if l2:
                c += l2.val
                l2 = l2.next

            ptr.next = ListNode(c % 10)
            ptr = ptr.next

            c = c // 10

        return s.next


# Convert Python list to Linked List
def create_linked_list(arr):
    dummy = ListNode(0)
    ptr = dummy

    for num in arr:
        ptr.next = ListNode(num)
        ptr = ptr.next

    return dummy.next


# Print Linked List
def print_linked_list(head):
    while head:
        print(head.val, end=" -> ")
        head = head.next
    print("None")


l1 = create_linked_list([2, 4, 3])
l2 = create_linked_list([5, 6, 4])

s = Solution()

result = s.addTwoNumbers(l1, l2)

print_linked_list(result)
