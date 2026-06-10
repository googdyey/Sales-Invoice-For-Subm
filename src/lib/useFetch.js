export function  useFetch () {
    
    const getData = async (url) => {
        try {
            const url = 'http://168.144.33.28:8081/api/v1/action/getall'
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Failed to fetch data: ${response.statusText} ${response.status}`)

            }

            const result = await response.json();
            return result
        } catch (err) {
            console.error(err)
        }
    }
    const sendData = async (url, data) => {
        try {
            const url = 'http://168.144.33.28:8081/api/v1/action/add'
            const response = await fetch(url, {
                method: 'POST',
                header: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch data: ${response.statusText} ${response.status}`)

            }

            const text = await response.text();
            console.log(text)
        } catch (err) {
            console.error(err)
        }
    }

    return {
        getData,
        sendData
    }
}