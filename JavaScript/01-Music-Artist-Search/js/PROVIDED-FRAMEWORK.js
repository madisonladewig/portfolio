/* PROVIDED-FRAMEWORK.ms
 *  
 *  Not another JavaScript Framework!
 *  
 *  Sorry, but it's true. I wanted to better appreciate modern JavaScript frameworks
 *  by first going through the pain of building my own ultra-tiny, app-specific and
 *  just-a-bit-buggy framework.
 *  
 *  And now, here you are: Reliving my pain. Good luck!!
 */




import Root from './components/PROVIDED/Root.js';
import { fetchGraydown, fetchJsonCollection } from './utils/fetch-wrappers.js';


export const createRoot = async (container) => {
    const initialState = {
        artists: [],
        albums: [],
        homeContent: { data: {}, content: ''},
        errors: []
    }
    // 1) Load the JSON data for this SPA
    try {
        initialState.artists = await fetchJsonCollection('/artists_mbids.json');
    } catch (error) {
        initialState.errors.push(error);
    }
    
    try {
        initialState.albums = await fetchJsonCollection('/top_albums.json');
       
    } catch (error) {
        initialState.errors.push(error);
    }

    try {
        initialState.homeContent = await fetchGraydown('/200.md');
    } catch (error) {
        initialState.errors.push(error);
    }

    return new Root({container, initialState});
}

