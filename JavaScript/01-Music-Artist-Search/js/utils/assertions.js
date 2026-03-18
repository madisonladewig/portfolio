/**
 * Verifies that the object supplied as an array is indeed an array of strings.
 * 
 * This is a general-purpose function intended for using JavaScript class constructors.
 * 
 * @param {{array: any, context: {name: string, paramName: string, description: string}}} assertion Details of what to assert
 */
export const assertStringArray = ({ array, context }) => {
    assertArray({array,context});

    // Verify that all the array elements are strings
    const types = array.filter(item => typeof item !== 'string');
    if (types.length > 0) {
        const details = types.map((item, position) => `[${position}]:${typeof item}`);
        throw new Error(`[${context.className}] Expected an array of ${context.description} for '${context.paramName}', but received some non-string elements in the array: ${details.join(', ')}`);
    }
}

export const assertArray = ({ array, context }) => {
    // Verify that it's an array
    if (!Array.isArray(array)) {
        throw new Error(`[${context}] Expected an array of CSS class names, but received a ${typeof array}`);
    }
}

export const assertObjectArray = ({ array, context, constructorName }) => {
    assertArray({array, context});

    const problems = array.filter(item => !(item instanceof constructorName))
    if (problems.length > 0) {
        const details = problems.map((item, position) => `[${position}]:${item.constructor.name}`);
    }
}
