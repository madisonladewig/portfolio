import VisibleComponent from "./VisibleComponent";
import { assertStringArray } from "../../utils/assertions";

const initialCharacter = (x) => x.trim()[0].toUpperCase();
const noDuplicates = (arr) => new Set(arr);

export default class ArtistDirectory extends VisibleComponent {
    constructor({ artists, classNames }) {
        super({ classNames });
        assertStringArray({ array: artists, context: new.target.name });

        this.#initials = Array.from(noDuplicates(artists.map(initialCharacter)));
    }

    #initials = [];

    render() {
        const root = super.render();

        let home = document.createElement('a');
        home.href = '/';
        home.appendChild(document.createTextNode('Home'));
        root.appendChild(home);

        const dash = document.createTextNode(' - ');
        root.appendChild(dash);

        this.#initials.forEach(initial => {
            let span = document.createElement('a');
            span.href = `list-${initial.toLowerCase()}`;
            let spanText = document.createTextNode(initial.toUpperCase());
            span.appendChild(spanText);
            root.appendChild(span);
            root.appendChild(dash.cloneNode(true));
        });
        let lastNode = root.childNodes.item(root.childNodes.length - 1);
        if(lastNode.constructor.name === 'Text') {
        root.removeChild(lastNode);
        }
       
        return root;
    }
}
