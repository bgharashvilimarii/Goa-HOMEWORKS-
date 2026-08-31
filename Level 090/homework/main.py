def land_perimeter(arr):
    result = 0
    
    for i in range(len(arr)):
        for x in range(len(arr[i])):
            P = 0
            
            if arr[i][x] != "X": continue
            
            if i == 0 or arr[i - 1][x] != "X": P += 1
            if i == len(arr) - 1 or  arr[i + 1][x] != "X": P += 1
            if x == 0 or arr[i][x - 1] != "X": P += 1
            if x == len(arr[i]) - 1 or  arr[i][x + 1] != "X": P += 1
            result += P
    return f"Total land perimeter: {result}"