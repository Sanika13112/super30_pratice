def add_three_numbers(a, b, c):
    return a + b + c


if __name__ == "__main__":
    a = float(input("Enter first number: "))
    b = float(input("Enter second number: "))
    c = float(input("Enter third number: "))

    result = add_three_numbers(a, b, c)

    print("Addition of three numbers =", result)