const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");

const manifest = {
    id: "org.myaddon.githubdemo",
    version: "1.0.0",
    name: "My GitHub Demo Catalog",
    description: "A custom Stremio catalog hosted via GitHub + Render",
    types: ["movie"],
    catalogs: [
        {
            type: "movie",
            id: "my-github-demo-catalog",
            name: "GitHub Movies"
        }
    ],
    resources: ["catalog"]
};

// Example catalog data
const movies = [
    {
        id: "tt0111161",
        type: "movie",
        name: "The Shawshank Redemption",
        poster: "https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmRhMC00ZDIzLWFmNTEtODM1ZDIzOTAxYjM2XkEyXkFqcGc@._V1_.jpg"
    },
    {
        id: "tt0068646",
        type: "movie",
        name: "The Godfather",
        poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmYtYTAwOC00ZjQ5LWJmNzEtYzNhZDIzN2NjYmViXkEyXkFqcGc@._V1_.jpg"
    }
];

const builder = new addonBuilder(manifest);

builder.defineCatalogHandler(() => {
    return Promise.resolve({ metas: movies });
});

serveHTTP(builder.getInterface(), { port: process.env.PORT || 7000 });
