type ToFahrenheitInput = {
    input: {
        celsius: number;
    };
};

type ToCelsiusInput = {
    input: {
        fahrenheit: number;
    };
};

export const resolvers = {
    Query: {
        toFahrenheit: (_: unknown, { input }: ToFahrenheitInput) => {
            const { celsius } = input;
            const fahrenheit = (celsius * 9) / 5 + 32;

            return { celsius, fahrenheit };
        },
        toCelsius: (_: unknown, { input }: ToCelsiusInput) => {
            const { fahrenheit } = input;
            const celsius = ((fahrenheit - 32) * 5) / 9;

            return { celsius, fahrenheit };
        }
    }
};
