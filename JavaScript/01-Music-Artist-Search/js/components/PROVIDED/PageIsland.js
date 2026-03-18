import VisibleComponent from "./VisibleComponent";

export default class PageIsland extends VisibleComponent {
    constructor({ defaultContent = 'No content has been provided for this Page Island', classNames }) {
        super({ classNames });
        this.#self = super.render();

        this.#defaultContent = document.createElement('div');
        this.#defaultContent.appendChild(document.createTextNode(defaultContent));
    }

    /**
     * Set up as a "singleton" so that there is only one representation of this.
     * The purpose of this design choice is to keep its "place" in the DOM and
     * allow its child contents to be "re-rendered" as-needed with whatever new
     * content might be required by the parent of this Page. 
     * @type {HTMLElement} 
     */
    #self = null;

    /** @type {HTMLDivElement} */
    #defaultContent = null;

    render(component) {
        if(component)
            this.#self.replaceChildren(component);
        else
            this.#self.replaceChildren(this.#defaultContent);
        return this.#self;
    }
}
