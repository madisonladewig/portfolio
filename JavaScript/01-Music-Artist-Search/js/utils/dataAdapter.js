/*  dataAdapter.js
 *  
 *  This module provides code for adapting data related to
 * recording artists and recording works
 */

/**
 * Associates a recording artist with the albums they produced.
 * 
 * Merges two sets of data (Artists and Albums) to produce a single, synthesized set of data about artists and their albums, sorted by the name of the artist.
 * 
 * If albums exist that do not have an associated artist, then an Artist entry is generated in the result with an empty string for the `.mbid` property.
 * 
 * The resulting album data is also sorted by `releaseDate` and certain data items are converted to JavaScript friendly data types.
 * @param {{artist: string, mbid: string}[] } artistArray 
 * @param {{album:string, artistName:string, releaseDate:string, genres:string, descriptors:string,averageRating:number, numberRatings:string,numerReviews:number}[]} albumArray 
 * @returns {{artist: string, mbid: string, albums: {title:string, releaseDate:Date | null, genres:string[], descriptors:string[], averageRating:number, numberRatings:number, numberReviews: number}[]}[]} Synthesized result of artist information
 */

import { fetchJsonCollection } from "./fetch-wrappers.js";


export function associateWorks(artistArray, albumArray) {
    
    // 1) Set up a result object where artists have an empty array of albums
    const result = artistArray.map(item => ({artist:item.artist, mbid: item.mbid, albums:[]}));

    // 2) Loop through albums and add the transformed album to the appropriate artist
    //    TODO: Complete this portion to merge the albumArray data into the final result.
    
    albumArray.forEach((topAlbum) => {

        let artistMatch = false;

        result.forEach((artistAlbum) => {
            if (artistAlbum.artist.toLowerCase().includes(topAlbum.artistName.toLowerCase())) {

                //Specs say to put the genres into an array.
                //Currently, they are just a string separated by a comma
                //https://www.w3schools.com/jsref/jsref_split.asp
                let albumGenres = topAlbum.genres.split(",");

                let noWhitespaceAlbumGenres = albumGenres.map((genre) => {
                    return genre.trim();
                })

                //releaseDate needs to also be of type Date, not string
                //https://stackoverflow.com/questions/5619202/parsing-a-string-to-a-date-in-javascript
                let albumReleaseDate = new Date(topAlbum.releaseDate);

                //Same as genres, need to be an array, not a CSV
                let albumDescriptors = topAlbum.descriptors.split(",");

                //Based on one of the tests, it seems that I need to trim whitespace from the descriptors:
                // albumDescriptors.forEach((description) => {
                //     description = description.trim();
                // })
                //The above method does not work for what I want. Why? Review later.
                //Need to map, which I took from class notes (Oct 8):
                let noWhitespaceAlbumDescriptors = albumDescriptors.map((description) => {
                    return description.trim();
                })

                //Need numberRatings - which is a string - to be an int without a comma
                //https://www.w3schools.com/jsref/jsref_replace.asp
                let ratingsAsNumber = parseInt(topAlbum.numberRatings.replace(",", ""));

                let modifiedAlbum = {
                    title: topAlbum.album,
                    releaseDate: albumReleaseDate,
                    genres: noWhitespaceAlbumGenres,
                    descriptors: noWhitespaceAlbumDescriptors,
                    averageRating: topAlbum.averageRating,
                    numberRatings: ratingsAsNumber,
                    numberReviews: topAlbum.numberReviews
                }

                artistAlbum.albums.push(modifiedAlbum);
                artistMatch = true;
            }
        })

        if (!artistMatch) {
            //Create a new object in the result array with the topAlbum in the albums array:

            result.push({artist:topAlbum.artistName,mbid:"",albums:[topAlbum]})

            console.log(topAlbum);
        }
    })

    // 3) Sort the results
    result.sort((a,b) => a.artist.toLowerCase().localeCompare(b.artist.toLowerCase()));
    result.forEach(artist => artist.albums.sort(dateComparison));

    // 4) Return the results
    return result;
}

const dateComparison = (a, b) => {
    let timeA = new Date(a.releaseDate);
    let timeB = new Date(b.releaseDate);

    timeA = timeA.getTime();
    timeB = timeB.getTime();

    const isInvalidA = isNaN(timeA);
    const isInvalidB = isNaN(timeB);

    if (isInvalidA && isInvalidB) return 0;
    if (isInvalidA) return 1;
    if (isInvalidB) return -1;

    return timeA - timeB;
};
