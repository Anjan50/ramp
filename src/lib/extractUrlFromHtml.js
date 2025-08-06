/**
 * Bonus: URL extraction script
 * 
 * Algorithmic steps to locate and validate each subtree occurrence:
 * 1. Parse HTML string into a Document object using DOMParser
 * 2. Traverse all <section> elements in document order
 * 3. For each <section>, check if data-id attribute starts with "92"
 * 4. Within matching sections, find all <article> descendants
 * 5. For each <article>, check if data-class attribute ends with "45"
 * 6. Within matching articles, find all <div> descendants
 * 7. For each <div>, check if data-tag attribute contains "78"
 * 8. Within matching divs, find direct child <b> elements with class="ref"
 * 9. Extract the "value" attribute from each matching <b> element
 * 10. Concatenate all extracted characters in document order to form the URL
 * 
 * Selector heuristics:
 * - <section data-id="92*"> - startsWith "92" (wildcard * means any characters after)
 * - <article data-class="*45"> - endsWith "45" (wildcard * means any characters before)
 * - <div data-tag="*78*"> - includes "78" (wildcard * means any characters before/after)
 * - <b class="ref" value="..."> - direct child with value attribute containing single character
 * 
 * Document order preservation is critical because the URL characters must be assembled
 * in the exact sequence they appear in the DOM to form the correct hidden URL.
 */

/**
 * Extracts the hidden URL from HTML by finding DOM subtrees matching the specified pattern
 * @param {string} html - The HTML string to parse
 * @returns {string} The reconstructed URL string
 */
export function extractUrlFromHtml(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  
  let url = '';
  
  // Find all section elements
  const sections = doc.querySelectorAll('section');
  
  sections.forEach(section => {
    const dataId = section.getAttribute('data-id');
    
    // Check if data-id starts with "92"
    if (dataId && dataId.startsWith('92')) {
      
      // Find all article descendants within this section
      const articles = section.querySelectorAll('article');
      
      articles.forEach(article => {
        const dataClass = article.getAttribute('data-class');
        
        // Check if data-class ends with "45"
        if (dataClass && dataClass.endsWith('45')) {
          
          // Find all div descendants within this article
          const divs = article.querySelectorAll('div');
          
          divs.forEach(div => {
            const dataTag = div.getAttribute('data-tag');
            
            // Check if data-tag contains "78"
            if (dataTag && dataTag.includes('78')) {
              
              // Find direct child <b> elements with class="ref"
              const bElements = div.children;
              for (let i = 0; i < bElements.length; i++) {
                const child = bElements[i];
                if (child.tagName === 'B' && child.classList.contains('ref')) {
                  const value = child.getAttribute('value');
                  if (value) {
                    url += value;
                  }
                }
              }
            }
          });
        }
      });
    }
  });
  
  return url;
} 