async function fetchGif(searchTerm) {
  const apiKey = process.env.TENOR_API_KEY;
  
  if (!apiKey) {
    return null;
  }
  
  try {
    const response = await fetch(
      `https://tenor.googleapis.com/v2/search?q=${encodeURIComponent(searchTerm)}&key=${apiKey}&client_key=peribot&limit=10`
    );
    
    if (!response.ok) {
      console.error('Tenor API error:', response.status);
      return null;
    }
    
    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.results.length);
      return data.results[randomIndex].media_formats.gif.url;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching GIF from Tenor:', error);
    return null;
  }
}

module.exports = { fetchGif };
