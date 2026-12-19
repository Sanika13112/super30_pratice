def add_three_numbers(a, b, c):
    return a + b + c


if __name__ == "__main__":
    a = int(input("Enter first number: "))
    b = int(input("Enter second number: "))
    c = int(input("Enter third number: "))

    result = add_three_numbers(a, b, c)

    print("Addition =", result)