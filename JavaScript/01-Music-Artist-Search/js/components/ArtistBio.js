import VisibleComponent from "./PROVIDED/VisibleComponent";
import MarkdownIt from "markdown-it";

export default class ArtistBio extends VisibleComponent {
    /** Private GrayDown content @type {{data:{image?:string}, content:string}} */
    #grayDown = {data:{}, content: ''};

    #artistName = '';

    /**
     * Constructs an Artist Biography
     * @param {{artist:string, grayDown:{data:object, content:string}, classNames:string[]}} artist Artist biography in GrayDown format.
     */
    constructor({artist, grayDown, classNames}) {
        super({classNames});
        this.#grayDown = grayDown;
        this.#artistName = artist;
    }

    /**
     * Renders an artist's biography from frontMatter-enhanced Markdown
     * @returns {HTMLElement} A DOM fragment containing an artist's biography
     */
    render() {
        const container = super.render();

        // TODO: Student code begins here...

        //Creating all the elements:
        let articleElement = document.createElement("article");


        //https://github.com/markdown-it/markdown-it?tab=readme-ov-file#usage-examples
        let md = MarkdownIt();
        let html = md.render(this.#grayDown.content);


        let divElement = document.createElement("div");

        divElement.innerHTML = `${html}`;

        //Appending everything:
        container.appendChild(articleElement);

        if (this.#grayDown.data.image != null) {
            let imgElement = document.createElement("img");
            imgElement.classList.add("bioImage");
            imgElement.setAttribute("src", `${this.#grayDown.data.image}`);
            imgElement.setAttribute("alt", `${this.#artistName}`);

            articleElement.appendChild(imgElement);
        }

        articleElement.appendChild(divElement);


        // TODO: ... End of student code

        return container;
    }
}
