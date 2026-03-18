import VisibleComponent from "./VisibleComponent";
import DirectoryEntry from "./DirectoryEntry";

export default class DirectoryEntries extends VisibleComponent {
    constructor({performers, classNames}) {
        super({classNames});
        this.#performers = performers
    }

    /** @type {{ artist:string, mbid:string}[]} */
    #performers = [];

    render() {
        const self = super.render();

        this.#performers.forEach(performer => {
            self.appendChild(new DirectoryEntry({performer, classNames: ['directoryEntry']}).render());            
        })

        return self;
    }
}

