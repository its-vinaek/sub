#include <stdio.h>
#include <stdlib.h>

int main() {
    double a, b; char op;
    printf("Basic Calculator (enter: number operator number, e.g. 2.5 + 3)\n");
    if (scanf("%lf %c %lf", &a, &op, &b) != 3) {
        printf("Invalid input\n");
        return 1;
    }
    double res = 0;
    switch(op) {
        case '+': res = a + b; break;
        case '-': res = a - b; break;
        case '*': res = a * b; break;
        case '/':
            if (b == 0) { printf("Division by zero\n"); return 1; }
            res = a / b; break;
        default: printf("Unsupported operator\n"); return 1;
    }
    printf("Result: %g\n", res);
    return 0;
}
