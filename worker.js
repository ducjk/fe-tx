self.onmessage = function(event) {
    const apiURL = 'http://localhost:3002/api/data'
  
    setInterval(() => {
      fetch(apiURL)
        .then(response => response.json())
        .then(data => {
            self.postMessage({ result: data });
        })
        .catch(error => {
          console.error('Error:', error);
        });
    }, 5000);
};