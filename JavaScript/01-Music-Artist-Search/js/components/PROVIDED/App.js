import VisibleComponent from "./VisibleComponent";
import ArtistDirectory from "./ArtistDirectory";
import PageIsland from "./PageIsland";
import ArtistBio from "../ArtistBio";
import DirectoryEntries from "./DirectoryEntries";
import { associateWorks } from "../../utils/dataAdapter";

export default class App extends VisibleComponent {
    constructor({state, classNames}){
        super({classNames});
        const artists = associateWorks(state.artists, state.albums);
        console.log(artists[0]);
        this.#state = {artists, homeContent: state.homeContent, errors: state.errors};

        const artistNames = this.#state.artists.map(info => info.artist);
        this.#directory = new ArtistDirectory({artists: artistNames, classNames: ['directoryNav']});
        this.#page = new PageIsland({defaultContent: this.defaultContent , classNames: this.#defaultClasses});
    }

    /**
     * @type {{artists:{artist: string, mbid: string, albums: {title:string, releaseDate:Date | null, genres:string[], descriptors:string[], averageRating:number, numberRatings:number, numberReviews: number}[]}, homeContent: {data:{}, content: ''}, errors:string[]}}
     */
    #state = {
        artists: [],
        homeContent: { data: {}, content: ''},
        errors: []
    }

    /** @type { ArtistDirectory } */
    #directory = null;
    /** @type { PageIsland } */
    #page = null;

    #defaultContent = 'Welcome to your Artist Directory. Click any of the links above to view artists starting with that character.';
    #defaultClasses = [];
    get defaultContent() { return this.#defaultContent; }
    set defaultContent(text) {
        this.#defaultContent = text;
        this.#page = new PageIsland({defaultContent: this.defaultContent , classNames: this.#defaultClasses});

    }

    render() {
        /*  App Hierarchy
            <>
this ->         <App>
                    <ArtistDirectory artists="" />
                    <Page>
                        <RecordingArtist />
                        |
                        <DirectoryEntries>
                            <DirectorEntry />
                        </DirectoryEntries>
                    </Page>
                </App>
            </>
        */
        const root = super.render();
        root.appendChild(this.#directory.render());
        const homePage = new ArtistBio({grayDown:this.#state.homeContent, classNames:[]});
        root.appendChild(this.#page.render(homePage.render()));

        return root;
    }

    renderBio(grayDown) {
        // Refresh <Page /> with a new <RecordingArtist />
        const temp = document.createElement('blockquote');

        const artistBio = new ArtistBio({grayDown, classNames:[]});
        temp.appendChild(artistBio.render());
        // temp.innerHTML = grayDown.content;
        // temp.innerHTML = `<ins>Future home of &lt;RecordingArtist /&gt;</ins>`;
        this.#page.render(temp);
    }

    renderDirectoryEntries(startsWith) {
        // Refresh <Page /> with a new <DirectoryEntries />
        // 1) Find the artists for the given initial character
        const requested = this.#state.artists.filter(item => item.artist.toLowerCase().startsWith(startsWith.toLowerCase()));

        const results = new DirectoryEntries({performers: requested, classNames: ['directoryResults']});

        this.#page.render(results.render());
    }

    renderHome() {
        // Render a "home" page
        // INSTRUCTOR TODO: Deal with how the "home page" should appear if there's a "bad" SPA route.
        // But for now....
        console.assert(false, 'This shouldn\'t happen unless the user is messing with hash tags in the URL');
    }

    renderMessage(message) {
        // Refresh <Page /> with a new <RecordingArtist />
        const temp = document.createElement('blockquote');
        temp.innerHTML = `<ins>${message}</ins>`;
        this.#page.render(temp);
    }
}
