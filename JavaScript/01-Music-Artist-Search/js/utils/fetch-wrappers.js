/* Fetch and Validate JSON + Markdown/Frontmatter */
import {default as matter} from 'gray-matter';

/**
 * Wraps the native `fetch` API in a way that standardizes the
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

  //https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw

  //https://developer.mozilla.org/en-US/docs/Web/API/Response/ok

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  } else if(response.headers.get("Content-Type") != "application/json") {
    throw new Error("Expected JSON response");
  }

  let data = []
  data = await response.json();

   if (!Array.isArray(data)) {
    throw new Error("Expected JSON array");
  } else {
      return data;
  }
}


/**
 * Wraps the naitive `fetch` API in a way that standardizes the
 * retrieval process for Markdown content with YAML frontmatter.
 * 
 * @param {string} url The URL of the Markdown resource
 * @param {RequestInit} options Initialization options for the fetch request
 * @returns {{data:{}, content:string}} Markdown with YAML frontmatter
 */
export async function fetchGraydown(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.statusText}`, { cause: response.status});
  }

  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("text/markdown")) {
    if (contentType.includes('text/html')) {
      // Likely fallback to index.html
      // because Vite is using connect-history-api-fallback
      throw new Error(`Possible 404`, { cause: 706 })
    }
    throw new Error("Expected Markdown response");
  }

  const text = await response.text();
  const richMarkdown = matter(text);

  return richMarkdown;
}
