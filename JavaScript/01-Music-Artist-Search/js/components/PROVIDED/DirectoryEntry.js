import VisibleComponent from "./VisibleComponent";

export default class DirectoryEntry extends VisibleComponent {
    constructor({performer, classNames}) {
        super({classNames});
        this.#performer = performer;
    }

    #performer = { artist: '', mbid: '', albums:[] }

    render() {
        const self = super.render();

        const performer = this.#performer;
        const qty = 2;

        const div = document.createElement('div');
        div.classList.add('directoryEntry');

        const dateAs_MMM_YYYY = (date) =>
        new Intl.DateTimeFormat('en-US', {
            month: 'short',
            year: 'numeric'
        }).format(new Date(date))

        let tagA, tagB, tagC, textNode;
        const header = document.createElement('header');                // <header>
        tagA = document.createElement('span');                          //   <span
        tagA.classList.add('performer');                                //       class='performer'>
        tagB = document.createElement('b');                             //     <b>
        textNode = document.createTextNode(performer.artist);           //       Petra
        tagB.appendChild(textNode);                                     //     </b>
        tagA.appendChild(tagB);                                         //   </span>
        tagC = document.createElement('span');                          //   <span>
        textNode = document.createTextNode('(');                        //     (
        tagC.appendChild(textNode);
        tagB = document.createElement('b');                             //     <b>
        textNode = document.createTextNode(performer.albums.length);    //       1
        tagB.appendChild(textNode);                                     //
        tagC.appendChild(tagB);                                         //     </b>
        let plural = performer.albums.length === 1 ? '' : 's';
        textNode = document.createTextNode(` album${plural})`);         //     album)
        tagC.appendChild(textNode);
        tagA.appendChild(tagC);                                         //   </span>
        header.appendChild(tagA);                                       // </header>

        tagA = document.createElement('a');
        tagA.href = `#load-${performer.mbid}`;
        textNode = document.createTextNode('View Bio');
        tagA.appendChild(textNode);
        tagB = document.createElement('span');
        tagB.appendChild(tagA);
        header.appendChild(tagB);

        div.appendChild(header);

        const ul = document.createElement('ul');
        performer.albums.slice(0,qty).forEach(album => {
            const li = document.createElement('li');
            tagA = document.createElement('span');
            textNode = document.createTextNode(album.title);
            tagA.appendChild(textNode);
            li.appendChild(tagA);
            textNode = document.createTextNode(' ');
            li.appendChild(textNode);
            tagA = document.createElement('mark');
            textNode = document.createTextNode('(');
            tagA.appendChild(textNode);
            const shortDate = dateAs_MMM_YYYY(album.releaseDate);
            textNode = document.createTextNode(shortDate);
            tagA.appendChild(textNode);
            textNode = document.createTextNode(')');
            tagA.appendChild(textNode);
            li.appendChild(tagA);
            ul.appendChild(li);
        });
        if(performer.albums.length > qty) {
            const li = document.createElement('li');
            const tagA = document.createElement('i');
            textNode = document.createTextNode('and others...');
            tagA.appendChild(textNode);
            li.appendChild(tagA);
            ul.appendChild(li);
        }

        div.appendChild(ul);

        const footer = document.createElement('footer');
        textNode = document.createTextNode('View details on ');
        footer.appendChild(textNode);
        tagA = document.createElement('a');
        tagA.href = `https://musicbrainz.org/artist/${performer.mbid}`;
        tagA.target = 'mbid';
        textNode = document.createTextNode('MusicBrainz');
        tagA.appendChild(textNode);
        footer.appendChild(tagA);

        div.appendChild(footer);

        self.appendChild(div);

        return self;
    }
}
