import { describe, it, expect, vi, beforeEach, beforeAll, afterEach, afterAll } from 'vitest';
import ArtistBio from '../js/components/ArtistBio';
import VisibleComponent from '../js/components/PROVIDED/VisibleComponent';
import MarkdownIt from 'markdown-it';

describe('ArtistBio.render() function', () => {
    const htmlBody = `<main><h1>Test Setup</h1></main>`;

    beforeEach(() => {
        document.body.innerHTML = htmlBody;
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });


    it.each(['article', 'img', 'div'])
    ('should use the DOM API to generate a(n) `<%s>` element', (tag) => {
        // Arrange
        const given = buildGivenProps();
        const sut = new ArtistBio(given);
        const spy = vi.spyOn(document, 'createElement');

        // Act
        const actual = sut.render();

        // Assert
        expect(spy).toHaveBeenCalledWith(tag);
    });

    it('should have the base class\' `<span>` as the root of the fragment', () => {
        // Arrange
        const given = buildGivenProps();
        const spy = vi.spyOn(VisibleComponent.prototype, 'render')
        const sut = new ArtistBio(given);

        // Act
        const actual = sut.render();

        // Assert
        expect(spy).toHaveBeenCalledOnce();
        expect(actual.tagName).toBe('SPAN');
    });

    it('should render the supplied markdown content', () => {
        // Arrange
        const given = buildGivenProps();
        const sut = new ArtistBio(given);

        // Act
        const actual = sut.render();

        // Assert
        expect(actual.innerHTML).toEqual(expect.stringContaining(expectedKeithGreen()));
    });

    it('should add the markdown content to the correct element', () => {
        // - check .innerHTML of `<div>`
        // Arrange
        const given = buildGivenProps();
        const sut = new ArtistBio(given);

        // Act
        const actual = sut.render();

        // Assert
        const article = actual?.firstElementChild;
        let lastChild = article?.lastElementChild;
        expect(lastChild).toBeInstanceOf(HTMLDivElement);
        expect(lastChild.innerHTML).toBe(expectedKeithGreen());
    });

    it('should assemble the elements correctly', () => {
        // - check fragment for proper parent/child relationships
        // Arrange
        const given = buildGivenProps();
        const sut = new ArtistBio(given);

        // Act
        const actual = sut.render();

        // Assert
        expect(actual).toBeInstanceOf(HTMLElement);
        expect(actual.tagName).toBe('SPAN');
        expect(actual.childElementCount).toBe(1);

        const article = actual.firstElementChild;
        expect(article).toBeInstanceOf(HTMLElement);
        expect(article.tagName).toBe('ARTICLE');
        expect(article.childElementCount).toBe(2);

        let firstChild = article.firstElementChild;
        expect(firstChild).toBeInstanceOf(HTMLImageElement);

        let lastChild = article.lastElementChild;
        expect(lastChild).toBeInstanceOf(HTMLDivElement);

        // From the expected default data, two headings and 3 paragraphs.
        expect(lastChild.childElementCount).toBe(5);
    });

    it('should not generate an `<img>` element', () => {
        // Arrange
        const given = buildGivenProps();
        given.grayDown.data = {};
        const sut = new ArtistBio(given);

        // Act
        const actual = sut.render();

        // Assert
        const article = actual?.firstElementChild;
        let firstChild = article?.firstElementChild;
        expect(firstChild).toBeInstanceOf(HTMLDivElement);
    });

    it.each([
        { property: 'src', value: expectedDefaultData().grayDown.data.image },
        { property: 'alt', value: expectedDefaultData().artist }
    ])
    ('should use the correct $value on the `<img>` $property', ({property, value}) => {
        // Arrange
        const given = buildGivenProps();
        const sut = new ArtistBio(given);

        // Act
        const actual = sut.render();

        // Assert
        const article = actual?.firstElementChild;
        let firstChild = article?.firstElementChild;
        expect(firstChild).toBeInstanceOf(HTMLImageElement);
        expect(firstChild[property]).toEqual(expect.stringContaining(value));
    });

    it('should apply the "bioImage" class to the `<img>` element', () => {
        // Arrange
        const given = buildGivenProps();
        const sut = new ArtistBio(given);

        // Act
        const actual = sut.render();

        // Assert
        const article = actual?.firstElementChild;
        let firstChild = article?.firstElementChild;
        expect(firstChild).toBeInstanceOf(HTMLImageElement);
        expect(firstChild.classList.length).toBe(1);
        expect(firstChild.classList.contains("bioImage")).toBeTruthy();
    });

    it('should not attempt to append the fragment directly to the DOM', () => {
        // NOTE: This is a "gimme" mark for the student.
        //       It's here just in case they do something silly.
        
        // Arrange
        const given = buildGivenProps();
        const sut = new ArtistBio(given);

        // Act
        const actual = sut.render();

        // Assert
        expect(document.body.innerHTML).toBe(htmlBody);
    });

});


/**
 * Creates a structured object with default values for unit testing. The default values are from {@link expectedDefaultData()}.
 *
 * @param {Object} params - The input parameters.
 * @param {string} [params.artist='Unknown Artist'] - The name of the artist.
 * @param {Object} [params.grayDown={ data: {}, content: '' }] - An object containing data and content.
 * @param {Object} [params.grayDown.data={}] - The data object inside grayDown.
 * @param {string} [params.grayDown.content=''] - The content string inside grayDown.
 * @param {string[]} [params.classNames=[]] - An array of class names.
 * @returns {{artist: string, grayDown: {data: object, content: string}, classNames: string[]}} The structured object with defaults applied.
 */
function buildGivenProps({
    artist = expectedDefaultData().artist,
    grayDown = { 
        data: expectedDefaultData().grayDown.data, 
        content: expectedDefaultData().grayDown.content },
    classNames = expectedDefaultData().classNames,
} = {}) {
    return {
        artist,
        grayDown,
        classNames,
    };
}

/**
 * Given defaults used in {@link buildGivenProps}.
 * @returns {{artist:string, grayDown:{data:object, content:string}, classNames:string[]}} Object fitting {@link ArtistBio} constructor parameters
 */
const expectedDefaultData = () => ({
    artist: 'Unknown Artist',
    grayDown: { 
        data: {
            image: '/img/artists/KeithGreen.jpg'
        },
        content: `
# Keith Green

## Trivia

Back in the 1970's, networks were looking to create a TV series
featuring some hot up-and-coming musical talent as the showcase
host. The idea was for a series like Carol Burnette, but around
musical talent rather than comedy.

In their review of candidates, it came down to this young man,
Keith Green, and a young couple, Donny and Marie Osmand.

Although the Osmands were selected for the TV series, Keith
went on to become a dominant figure in the Contemporary Christian
Music (CCM) scene. He left an enduring mark on the industry
even after his untimely death in 1982 in a plane crash.
        ` },
    classNames: [],
});

const expectedKeithGreen = () => new MarkdownIt().render(expectedDefaultData().grayDown.content);
