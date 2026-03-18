import { assertStringArray } from "../../utils/assertions";

export default class VisibleComponent {
    /**
     * Renders the root component as a `<span>` DOM element
     * @returns {HTMLElement} A DOM fragment of the content
     */
    render() {
        const root = document.createElement('span');
        root.id = this.#id;
        root.dataset.component = this.#componentName;
        root.classList.add(...this.classNames);
        return root;
    }

    /** Private variables */
    #componentName = '';
    #id = '';
    #classNames = [];
    /** An array of CSS class names @type {string[]} */
    get classNames() { return this.#classNames.slice(); }

    /**
     * Constructs a root component that renders a `<span>` element with the supplied class names. Rendering is performed using the {@link render} method.
     * @param {{classNames:string[]}} props An object with an array of CSS class names to apply during rendering.
     */
    constructor({classNames}){
        this.#componentName = new.target.name;
        const guid = crypto.randomUUID();
        this.#id = `${this.#componentName}_${guid.split('-')[0]}`;

        const context = {name: this.#componentName, paramName: 'classNames', description: 'CSS class names'}
        assertStringArray({array: classNames, context})

        this.#classNames = classNames;
    }
}
