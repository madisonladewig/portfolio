import { http, HttpResponse } from 'msw';

const Network = {
    get goodJsonArrayResponse() { return '/albums.json'; },
    get jsonObjectResponse() { return '/about.json'; },
    get nonJsonResponse() { return '/hello.html'; },
    get badServer_404_Response() { return '/secrets.txt'; },
    get badServer_500_Response() { return '/sabatoged.js'; },
    get handlers() {
        return [
            http.get(this.goodJsonArrayResponse, () => HttpResponse.json([])),
            http.get(this.jsonObjectResponse, () => HttpResponse.json({ isProduction:false})),
            http.get(this.nonJsonResponse, () => HttpResponse.html('<h1>Hello World</h1>')),
            http.get(this.badServer_404_Response, () => new HttpResponse(null, { status: 404 })),
            http.get(this.badServer_500_Response, () => new HttpResponse(null, { status: 500 }))
        ];
    }
}
export default Network;
