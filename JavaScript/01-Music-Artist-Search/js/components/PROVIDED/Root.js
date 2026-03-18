import App from "./App.js";
import { configureRouter } from "../../utils/spa-router.js";
import { fetchGraydown } from "../../utils/fetch-wrappers.js";

export default class Root {
    /** @type {HTMLElement} */
    #container = null;

    /** @type {App} */
    #app = null;
    get app() { return this.#app; }

    /**
     * Generates an event handler for SPA (single-page-application) navigation events.
     * 
     * Note that this design choice to return a function is made so that we can leverage
     * closures in JavaScript. By using the {@link app} parameter inside the returned
     * event handler, we are able to get what otherwise would be an inaccessible reference
     * to the top-level component of our web application.
     * 
     * @param {App} app A reference to the app component
     * @returns {(evt:CustomEvent):{void}} An event handler for `'nav'` events
     */
    #refreshPage(app) {
        return function(evt) {
            /* This is the core of the SPA route handling of 'nav' events */
            // 1) Get the details of the navigation event
            const {navType, pageContent} = evt.detail;
            // 2) Get any external data (if necessary)
            if(navType === 'load') {
                // then we need to get the bio of the artist
                fetchGraydown(`/bios/${pageContent}.md`)
                    .then(bio => {
                        app.renderBio(bio);
                    })
                    .catch(err => {
                        if(err.cause === 706) {
                            fetchGraydown('/bios/-missing.md')
                                .then(sorry => {
                                    app.renderBio(sorry);
                                })
                                .catch(err => {
                                    app.renderMessage(err);
                                })
                        } else {
                            app.renderMessage(err);
                        }
                    });
            } else if(navType === 'list') {
                // then we need to re-render <DirectoryEntries />
                app.renderDirectoryEntries(pageContent);
            } else {
                // Then it's an un-recognized SPA route,
                // so we'll just re-render the default page content.
                app.renderHome();
            }
        }
    }

    constructor({ container, initialState }) {
        // 0) Capture the container
        this.#container = container;
        // 1) Configure the router to intercept links to this same page
        configureRouter(this.#container)
        //      #list-A
        //      #load-UUID

        // 3) Construct the initial <App> component
        this.#app = new App({state: initialState, classNames:[]})

        // 4) Listen for routing events
        this.#container.addEventListener('nav', this.#refreshPage(this.#app));
    }

    render() {
        this.#container.replaceChildren(this.#app.render());
    }
}
