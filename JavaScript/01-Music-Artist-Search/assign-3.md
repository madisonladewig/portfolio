# CPSC 1520 Assignment 3: Artist Directory

<!--

## REMOVE LATER

1. Start with an empty main branch
2. GitHub Lab/Skills approach - use of GitHub issues to guide the initial setup
3. After creating the project,
   1. Do a Pull Request to add the tests and .gitattributes files, license, etc. to the default branch.

- [ ] ~~NPM/NODE Project~~
  - [ ] ~~Create a vite-based project: `pnpm create vite@latest` + vanilla + JavaScript~~
- [ ] Fetch to GET/POST to a local REST API (by json-server)
- [ ] SEARCH of data via a GET request (rather than "filtering" locally stored data, as in the last assignment)
- [ ] POST (to add) and DELETE (to remove) data in the "back end"
- [ ] DOM API
  - [ ] using `document.createElement()` and attaching
  - [ ] Removing items from the DOM
- [ ] :100: - Deploy to DOCKER?

`Give me a short 5 paragraph biographical review of the musical career of the following performer(s): ${name}. Include any significant awards or accolades as well as a link to a Wikipedia article about them. Do not plagarize from Wikipedeia, but try to have accurate information.

If the performer is an individual, state their dates of birth and (if applicable) death; if the performer is a band, state the date of their formation and (if applicable) their dissolution as a band.

Please put the review in a code fence as markdown format.`





 -->

## Introduction

You're one week into a co-op summer job (Yay!) and you've been given this assignment by your supervisor. They want to you dive into an existing web application and complete some un-finished code left by a previous co-op student. "It's almost all complete," they said, "There's only a handful of functions to finish up."

You took a quick look at the code base (this starter kit), and now you're thinking ***WTF?!***<sup>&dagger;</sup>. But you quickly realize it's all your fault. During your job interview, they asked if you know JavaScript, and you confidently said "Yes!"

> - <sup>&dagger;</sup> - *What's That For?*

But a co-worker reassured you. "Don't panic. It's actually about 90% done. There's only a little bit left." And then they whipped up this document to help you along. "After all," she said, "you're here to learn."

[The work you are assigned to do](#your-tasks) involves:

- Completing the implementation of a wrapper function around the `fetch()` API.
- Completing an implementation to transform two arrays into a single synthesized result.
- Generating DOM elements used in rendering content on the page.

----

## Instructions

The web app is a simple one - it allows people to see a list of the recording artists for albums in their personal database. Right now, it's just a proof-of-concept app. Instead of a real database, all the dynamic content is loaded from JSON and Markdown files.

It's been designed as a "single-page application" (SPA). The web site is just a single page, but the end-user has the illusion of it being a multi-page website. That's all made possible because of a *page-routing* system that has been set up. When the user clicks a link that goes to the same domain, instead of loading up a completely separate page, the URL is given a "hash tag" and only *part* of the page gets re-rendered in response. All the links that go to external sites are set up to open those in a separate browser tab.



## Your Tasks

### Fetching Utility for JSON Arrays

An incomplete implementation exists for the `fetchJsonCollection()` utility function. Your task is to complete this function's code by performing the actual JSON parsing of the response and by ensuring that it returns the correct data. Here is the stub as found in the [`fetch-wrapper.js`](./js/utils/fetch-wrappers.js) module.

```js
/**
 * Wraps the naitive `fetch` API in a way that standardizes the
 * retrieval processing for an array in JSON format.
 *
 * @param {string} url The URL of the JSON resource
 * @param {RequestInit} options Initialization options for the fetch request
 * @returns
 */
export async function fetchJsonCollection(url, options = {}) {
  const response = await fetch(url, options);

  // TODO: Add validation by ensuring the response is ok
  //       and that the content type correctly identifies
  //       that the response contains JSON information.
  //       Also ensure that the resulting parsed JSON
  //       is an array of values.
  const data = []; // 👀 Replace this line as appropriate

  return data;
}
```

As noted in the comments, you must ensure that the result is indeed an array that was retrieved as JSON before sending back the data. Several things could potentially be incorrect in the response. If any of the following problems occur, throw an error with the associated message.

- The response might not be a status `200`. Throw an error with the message `HTTP error! Status: ${response.status}` if the response is not ok.
- The response from the server might not be JSON. Verify the [content type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Type#content-type_in_a_rest_api_using_json) is correct. If there is a problem throw an error with the message `Expected JSON response`.
- Even if the response is JSON, it might not be an array. Check that it is indeed an array, and if not, respond with an error and message of `Expected JSON array`.

### Data Adapter Utility Function

A utility function has been started to adapt the separate artist and album arrays into a single synthesized list. Your task is to complete the synthesis of the two sets of data by ensuring each album is registered under the correct artist. If there are no artists for the album, then the album must be added as a new artist in the `result`.

The function is partially complete and is as follows.

```js
/**
 * Associates a recording artist with the albums they produced.
 *
 * Merges two sets of data (Artists and Albums) to produce a single,
 * synthesized set of data about artists and their albums, sorted by
 * the name of the artist.
 *
 * If albums exist that do not have an associated artist, then an
 * Artist entry is generated in the result with an empty string for
 * the `.mbid` property.
 *
 * The resulting album data is also sorted by `releaseDate` and certain
 * data items are converted to JavaScript friendly data types.
 * @param {{artist: string, mbid: string}[] } artistArray
 * @param {{album:string, artistName:string, releaseDate:string, genres:string, descriptors:string,averageRating:number, numberRatings:string,numerReviews:number}[]} albumArray
 * @returns {{artist: string, mbid: string, albums: {title:string, releaseDate:Date | null, genres:string[], descriptors:string[], averageRating:number, numberRatings:number, numberReviews: number}[]}[]}
 */
export function associateWorks(artistArray, albumArray) {
    // 1) Set up a result object where artists have an empty array of albums
    const result = artistArray.map(item => ({artist:item.artist, mbid: item.mbid, albums:[]}));

    // 2) Loop through albums and add the transformed album to the appropriate artist
    //    TODO: Complete this portion to merge the albumArray data into the final result.

    // 3) Sort the results
    result.sort((a,b) => a.artist.toLowerCase().localeCompare(b.artist.toLowerCase()));
    result.forEach(artist => artist.albums.sort(dateComparison));

    // 4) Return the results
    return result;
}
```

Thankfully, JSDoc comments have already been added to this function, which should make completing it somewhat easier. Here's a screenshot of what those docs look like when you hover over the function name. Use this as a reference on how the data needs to be transformed.

![jsdoc](./media/jsdocs-light.png)


### `ArtistBio` Component

Your task in completing this component is to finish the `render()` method of the `ArtistBio` class. Currently, it's stubbed out as follows.

```js
/**
 * Renders an artist's biography from frontMatter-enhanced Markdown
 * @returns {HTMLElement} A DOM fragment containing an artist's biography
 */
render() {
    const container = super.render();

    // TODO: Replace the following with the correct DOM API calls
    //       required to assemble the biography in an <article>


    return container;
}
```

You are to use the DOM API in creating all the HTML elements for this function. Remember to append the content to the `container`. The effective HTML of the DOM fragment you are to create should look like this (excluding the comments).

```html
<article>
    <!-- The image may or may not be present, depending on the #grayDown.data -->
    <img class="bioImage" src="img/bios/Petra_2003_new.jpg" alt="Petra">
    <div>
        <!-- Markdown rendering of #grayDown.content -->
    </div>
</article>
```

The `ArtistBio` class has a private property called `#grayDown` which is an object with `.data` and `.content` properties. The content property is markdown text which must be converted into HTML and then injected into the `<div>` element's `.innerHTML`. The data property may or may not contain an image; do not create an `'img'` element if that is absent. If you do show the image, set the `alt` to the `#artistName` of the component. Here are the properties provided for you in the class.

```js
    /** Private GrayDown content @type {{data:{image?:string}, content:string}} */
    #grayDown = {data:{}, content: ''};

    #artistName = '';
```

Use the MarkdownIt constructor imported in the module to do the Markdown to HTML conversion. For instructions on how to use this component, see the [documentation on GitHub](https://github.com/markdown-it/markdown-it/blob/master/README.md#usage-examples).



----

## But Why?

You might be asking yourself five key questions about this assignment - the 5 W's: *Who*, *What*, *When*, *Where*, and *Why*.

- *Who* created all this code?
  - *Names have been changed to protect the ~~innocent~~ guilty.*
- *What* relevance does this have to learning JavaScript?
  - *More than you might think. In truth, we learn to **read** before we learn to **write**. And most of your career will be spent reading code, not writing it.*
- *When* did the author find the time to build this?
  - *In the wee hours of the night, in a sleep-deprived state, under a tight deadline and a bright moon.*
- *Where* can I learn how this code works?
  - *Three approaches: First, put a breakpoint in the start of `main.js` and just follow along as the code runs. Second, look to the MDN docs for official explanations of the JavaScript language. Third, try pasting some of the **provided** code into some AI and ask for an explanation.*
  - *But **do not** try to get AI to write any code that **you are assigned** to do on your own!*
- *Why* does this code seem so over-engineered?
  - *Read on, and you will learn....*

> *Standing on the shoulders of giants...* ([source](https://en.wikipedia.org/wiki/Standing_on_the_shoulders_of_giants))

The JavaScript ecosystem is repleat with high quality frameworks. Angular, React, Vue, Svelte, and Solid are the best examples of modern times. On top of these are the meta-frameworks, such as NextJS, SvelteKit, Astro, and others.

> JavaScript Frameworks

| You | Angular | React | Vue | Svelte | Solid |
|:---:|---------|-------|-----|--------|-------|
| ![](./media/xkcd-frameworks-2.png) | [**Angular**](https://angular.dev) (Version **20.0.2**) was developed by the Angular Team at Google and re-released in 2016 (as Angular 2+), with over **90k GitHub stars**. | [**React**](https://react.dev) (Version **19.1.0**) was created by Jordan Walke at Facebook in 2013 and has over **215k GitHub stars**. | [**Vue**](https://vuejs.org) (Version **3.4.21**) was created by Evan You in 2014 and has earned over **210k GitHub stars**. | [**Svelte**](https://svelte.dev) (Version **5.33.2**) was created by Rich Harris in 2016 and has over **75k GitHub stars**. | [**Solid**](https://www.solidjs.com/) (Version **1.9.7**) was created by Ryan Carniato in 2020 and has over **25k GitHub stars**. |


Each framework and meta-framework aims to simplify the lives of modern developers while at the same time empowering them to create more sophisticated applications than would normally be possible with just [**Vanilla JavaScript**](https://www.geeksforgeeks.org/javascript/what-is-vanilla-javascript/).

The challenge with jumping into these frameworks is that they often incur a (sometimes steep) learning curve. The key to learning these is to remember that they are **all** based on Vanilla JavaScript. So that makes JavaScript fundamentals essential to learning any framework.

Under the hood, all of these make heavy use of DOM API calls such as **`document.createElement()`**. In fact, they all excel at *hiding* the use of the DOM API from you, the developer.

The purpose of **this** assignment is to present you with a web application that loosely resembles the component-based capabilities of such frameworks while *exposing* you to the DOM API that makes the code work.

There's actually not a lot of code that you have to write for this assignment. But there will be a good bit of code for you to *read* if you want to better appreciate how it all weaves and fits together.

> *Learn from the mistakes of others. You won't live long enough to make them all yourself.*

So, as you reflect on the approaches taken in the code provided in this starter kit, you might imagine wanting to do something similar on your own. My advice? **Don't.** Instead, just pick an existing framework and explore how it works. When you do, you will begin to appreciate how wonderfully they've hidden the plumbing!

In summary, this assignment is marked on the code you write, but your education and skill-set is based on the code you read. If you can follow how the code works, then that in itself demonstrates a good understanding of JavaScript fundamentals!



----

----

## Marking Guide

Your project has been set up as a Node project complete with automated tests. The project is already configured with a built-in web server; instructions on how to launch the server will be given in class. Automated tests are included, and your instructor will guide you in running the tests locally. Do **not** modify the tests or the project settings.

> **NOTE:** A certain set of tests (marked by "PROVIDED CODE:") are provided as an internal check that the supplied code is working correctly. These tests should run "green", and you will not be given credit for these passing tests. HOWEVER, you may be docked marks if any of these tests should wind up failing and going "red". This is to ensure that you do not break the functionality of code that has been provided to you at the start of this assignment.

- **`dataAdapter.js` - `associateWorks()` function** (18)
  - [ ] should produce an array with 0 entries
  - [ ] should produce an array with 1 entries
  - [ ] should produce an array with 3 entries
  - [ ] should associate album 'No Compromise' with 'Keith Green'
  - [ ] should associate album 'Declaration' with 'Steven Curtis Chapman'
  - [ ] should generate a new artist 'Don Francisco' because of album 'Gotta Tell Somebody'
  - [ ] should generate a new artist 'Rick Mercer' because of album 'This Albums Has 22 Songs'
  - [ ] should assign an empty string to the .mbid for 'Rick Mercer'
  - [ ] should map an input album's 'album' to the output artist's album 'title'
  - [ ] should map an input album's 'numberRatings' to the output artist's album 'numberRatings'
  - [ ] should map an input album's 'averageRating' to the output artist's album 'averageRating'
  - [ ] should map an input album's 'numberReviews' to the output artist's album 'numberReviews'
  - [ ] should map an input album's 'releaseDate' to the output artist's album 'releaseDate'
  - [ ] should map an input album's 'genres' to the output artist's album 'genres'
  - [ ] should map an input album's 'descriptors' to the output artist's album 'descriptors'
  - [ ] should produce an array of 2 albums for the artist "Formerly Called Prince"
  - [ ] should not create extra properties for each artist
  - [ ] should not create extra properties on an artist's album entries
- **`ArtistBio.render()` function** (12)
  - [ ] should use the DOM API to generate a(n) `<article>` element
  - [ ] should use the DOM API to generate a(n) `<img>` element
  - [ ] should use the DOM API to generate a(n) `<div>` element
  - [ ] should have the base class' `<span>` as the root of the fragment
  - [ ] should render the supplied markdown content
  - [ ] should add the markdown content to the correct element
  - [ ] should assemble the elements correctly
  - [ ] should not generate an `<img>` element
  - [ ] should use the correct '/img/artists/KeithGreen.jpg' on the `<img>` 'src'
  - [ ] should use the correct 'Unknown Artist' on the `<img>` 'alt'
  - [ ] should apply the "bioImage" class to the `<img>` element
  - [ ] should not attempt to append the fragment directly to the DOM
- **`fetchWrappers.js` - `fetchJsonCollection() function` function** (5)
  - [ ] should accept a 200 `ok` status for a JSON array
  - [ ] should reject a bad 404 server response
  - [ ] should reject a bad 500 server response
  - [ ] should reject a non-JSON response
  - [ ] should reject a non-array JSON response
- **Coding Standards and Other Requirements<sup>&ddagger;</sup>** (*deductions*)
  - [ ] -1 - Missing your full student name in the `README.md` file.<sup>&dagger;</sup>
  - [ ] -1 - Missing your GitHub username in the `package.json`'s `author` field.
  - [ ] -2 - JavaScript formatting and structure
  - [ ] -1 (Each) - Breaking/altering unit tests that are checking your code.
  - [ ] -1 (Each) - Breaking/altering unit tests for *PROVIDED CODE*

> Notes:
>
> - (✓) - Indicates a test that passes without really doing anything. But if you break the test, you lose the mark.
> - <sup>&dagger;</sup> - It's assumed that your name will be at least three characters long. You should use your **full name**. Including your full name where indicated in your assignments is a regular expectation for this course, and you may be docked marks if it is not included.
> - <sup>&ddagger;</sup> - A manual review of your code will be performed to ensure it adheres to proper standards and meets any additional requirements not covered by the automated tests. Failure to meet these requirements will result in deductions indicated in the marking guide.
