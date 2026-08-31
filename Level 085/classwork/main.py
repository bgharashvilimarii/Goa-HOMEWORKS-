
# print(int((4.4 * 2 + 0.5)) / 2)



def longest_palindrome (s):
    result = 0
    for i in range(len(s)): # = 3  i = 0,1,2
        for char in range(i + 1, len(s) + 1): # i = 1  lens = 4
            palindrome = s[i:char]
            if palindrome == palindrome[::-1]: # ==aab
                if len(palindrome) > result:
                    result = len(palindrome)
    return result


            




print(longest_palindrome("baa"))
