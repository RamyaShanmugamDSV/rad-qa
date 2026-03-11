export const typeDefs = `#graphql
    type Temperature {
        "Represents a temperature value in Celsius"
        celsius: Float!
        "Represents a temperature value in Fahrenheit"
        fahrenheit: Float!
    }

    input ToFahrenheitInput {
        "The temperature in Celsius to convert to Fahrenheit"
        celsius: Float!
    }

    input ToCelsiusInput {
        "The temperature in Fahrenheit to convert to Celsius"
        fahrenheit: Float!
    }

    type Query {
        "Convert Celsius to Fahrenheit"
        toFahrenheit(input: ToFahrenheitInput!): Temperature!
        "Convert Fahrenheit to Celsius"
        toCelsius(input: ToCelsiusInput!): Temperature!
    }
`;
