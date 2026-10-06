def word_count(s: str) -> int:
    alp = "abcdefghijklmnopqrstuvwxyz"
    str = s.lower().split(" ")
    list = []
    for a in alp:
        for i in str:
            for char in i:
                if char == a:
                    list.append(i)
            return list




print(word_count("hello there"))