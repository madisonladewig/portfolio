import { describe, it, expect } from "vitest";
import { associateWorks } from "../js/utils/dataAdapter";

describe("dataAdapter.js associateWorks() function", () => {
  it.each([0, 1, 3])("should produce an array with %d entries", (count) => {
    // Arrange
    const artists = givenArtists();
    const start = artists.length - count;
    const albums = []; //givenAlbums();

    // Act
    const actual = associateWorks(artists.slice(start), albums);

    // Assert
    expect(actual.length).toBe(count);
  });

  it.each([
    {
      artist: expectedArtists()[0].artist,
      album: expectedArtists()[0].albums[0].title,
    },
    {
      artist: expectedArtists()[2].artist,
      album: expectedArtists()[2].albums[2].title,
    },
  ])("should associate album $album with $artist", ({ artist, album }) => {
    // Arrange
    const artists = givenArtists();
    const albums = givenAlbums().reverse(); // just to mix it up ;)

    // Act
    const actual = associateWorks(artists, albums);

    // Assert
    const found = actual.find((result) => result.artist === artist);
    expect(found.albums).toEqual(
      expect.arrayContaining([expect.objectContaining({ title: album })])
    );
  });

  it.each([
    { artistName: "Don Francisco", album: "Gotta Tell Somebody" },
    { artistName: "Rick Mercer", album: "This Albums Has 22 Songs" },
  ])(
    "should generate a new artist $artistName because of album $album",
    ({ artistName, album }) => {
      // Arrange
      const artists = givenArtists();
      const extraAlbum = {
        album,
        artistName,
        releaseDate: "Nov 1978",
        genres: "",
        descriptors: "heartfelt",
        numberRatings: "1.2K",
        averageRating: 4.6,
        numberReviews: 87,
      };
      const albums = [...givenAlbums(), extraAlbum];

      // Act
      const actual = associateWorks(artists, albums);

      // Assert
      expect(actual).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ artist: artistName }),
        ])
      );
    }
  );

  it.each([{ artistName: "Rick Mercer", album: "This Albums Has 22 Songs" }])(
    "should assign an empty string to the .mbid for $artistName",
    ({ artistName, album }) => {
      // Arrange
      const artists = givenArtists();
      const extraAlbum = {
        album,
        artistName,
        releaseDate: "Nov 1978",
        genres: "",
        descriptors: "heartfelt",
        numberRatings: "1.2K",
        averageRating: 4.6,
        numberReviews: 87,
      };
      const albums = [...givenAlbums(), extraAlbum];

      // Act
      const actual = associateWorks(artists, albums);

      // Assert
      expect(actual).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ artist: artistName, mbid: "" }),
        ])
      );
    }
  );

  // NOTE: The next three tests "appear" as duplicates, but
  //       need different processing to compare expectations
  it.each([
    { givenAlbumProp: "album", expectedAlbumProp: "title" },
    { givenAlbumProp: "numberRatings", expectedAlbumProp: "numberRatings" },
    { givenAlbumProp: "averageRating", expectedAlbumProp: "averageRating" },
    { givenAlbumProp: "numberReviews", expectedAlbumProp: "numberReviews" },
  ])(
    "should map an input album's $givenAlbumProp to the output artist's album $expectedAlbumProp",
    ({ givenAlbumProp, expectedAlbumProp }) => {
      // Arrange
      const artists = givenArtists();
      const albums = givenAlbums();

      const given = albums[0];
      const expected = expectedArtists()
        .flatMap((artist) => artist.albums)
        .find((album) => album.title === given.album);
      expect(expected).toBeDefined();

      // Act
      const results = associateWorks(artists, albums);
      const actual = results
        .flatMap((artist) => artist.albums)
        .find((album) => album.title === expected.title);

      // Assert
      // Asserting one instance is enough
      expect(
        actual,
        `expected to find an album titled ${expected.title}`
      ).toBeDefined();
      expect(
        actual[expectedAlbumProp],
        `for the album titled ${expected.title}`
      ).toBe(expected[expectedAlbumProp]);
    }
  );

  it.each([
    { givenAlbumProp: "releaseDate", expectedAlbumProp: "releaseDate" },
  ])(
    "should map an input album's $givenAlbumProp to the output artist's album $expectedAlbumProp",
    ({ givenAlbumProp, expectedAlbumProp }) => {
      // NOTE: Comparing Date objects
      // Arrange
      const artists = givenArtists();
      const albums = givenAlbums();

      const given = albums[0];
      const expected = expectedArtists()
        .flatMap((artist) => artist.albums)
        .find((album) => album.title === given.album);
      expect(expected).toBeDefined();

      // Act
      const results = associateWorks(artists, albums);
      const actual = results
        .flatMap((artist) => artist.albums)
        .find((album) => album.title === expected.title);

      // Assert
      // Asserting one instance is enough
      expect(
        actual,
        `expected to find an album titled ${expected.title}`
      ).toBeDefined();
      expect(actual[expectedAlbumProp]).toStrictEqual(
        expected[expectedAlbumProp]
      );
    }
  );

  it.each([
    { givenAlbumProp: "genres", expectedAlbumProp: "genres" },
    { givenAlbumProp: "descriptors", expectedAlbumProp: "descriptors" },
  ])(
    "should map an input album's $givenAlbumProp to the output artist's album $expectedAlbumProp",
    ({ givenAlbumProp, expectedAlbumProp }) => {
      // NOTE: Comparing arrays
      // Arrange
      const artists = givenArtists();
      const albums = givenAlbums();

      const given = albums[0];
      const expected = expectedArtists()
        .flatMap((artist) => artist.albums)
        .find((album) => album.title === given.album);
      expect(expected).toBeDefined();

      // Act
      const results = associateWorks(artists, albums);
      const actual = results
        .flatMap((artist) => artist.albums)
        .find((album) => album.title === expected.title);

      // Assert
      // Asserting one instance is enough
      expect(
        actual,
        `expected to find an album titled ${expected.title}`
      ).toBeDefined();
      expect(actual[expectedAlbumProp]).toStrictEqual(
        expect.arrayContaining(expected[expectedAlbumProp])
      );
    }
  );
  // ... end of NOTE set.

  it.each(["Formerly Called Prince"])(
    'should produce an array of 2 albums for the artist "%s"',
    (artistName) => {
      // Arrange
      const artists = givenArtists();
      const title = "Hits Under My Old Name";
      const vol_1 = {
        album: `${title} - Vol. 1`,
        artistName,
        releaseDate: "Nov 2012",
        genres: "",
        descriptors: "",
        numberRatings: "1.2K",
        averageRating: 4.6,
        numberReviews: 87,
      };
      const vol_2 = {
        album: `${title} - Vol. 2`,
        artistName,
        releaseDate: "Dec 2012",
        genres: "",
        descriptors: "",
        numberRatings: "1.2K",
        averageRating: 4.6,
        numberReviews: 87,
      };
      const albums = [vol_1, ...givenAlbums(), vol_2];

      // Act
      const result = associateWorks(artists, albums);
      const actual = result.find(
        (performer) => performer.artist === artistName
      );

      // Assert
      expect(actual.albums.length).toBe(2);
    }
  );

  it("should not create extra properties for each artist", () => {
    // Arrange
    const artists = givenArtists();
    const albums = givenAlbums();

    // Act
    const actual = associateWorks(artists, albums);

    // Assert
    expect(Object.getOwnPropertyNames(actual[0]).length).toBe(3);
  });

  it("should not create extra properties on an artist's album entries", () => {
    // Arrange
    const artists = givenArtists();
    const albums = givenAlbums();

    // Act
    const actual = associateWorks(artists, albums);

    // Assert
    expect(Object.getOwnPropertyNames(actual[0].albums[0]).length).toBe(7);
  });
});

/**
 * Artist information suitable as arguments for {@link associateWorks}.
 *
 * @returns {{artist: string, mbid: string}[] } An array of artists
 */
const givenArtists = () =>
  [
    { artist: "Keith Green", mbid: "f3b8c9a2-1e4f-4d5a-9c3e-8a7f2b6d4c1e" },
    { artist: "Rich Mullins", mbid: "7d2e1b4f-9a3c-4e6f-b2d1-3c9a8f7e5b0d" },
    {
      artist: "Steven Curtis Chapman",
      mbid: "c1e2f3a4-5b6d-7e8f-9a0b-1c2d3e4f5a6b",
    },
  ].slice();

/**
 * Album information suitable as arguments for {@link associateWorks}.
 * @returns {{album:string, artistName:string, releaseDate:string, genres:string, descriptors:string,averageRating:number, numberRatings:string,numberReviews:number}[]} An array of albums
 */
const givenAlbums = () =>
  [
    {
      album: "No Compromise",
      artistName: "Keith Green",
      releaseDate: "Nov 1978",
      genres: "Contemporary Christian, Gospel",
      descriptors: "Piano-driven, passionate, spiritual, heartfelt",
      numberRatings: "1,200",
      averageRating: 4.6,
      numberReviews: 87,
    },
    {
      album: "A Liturgy, a Legacy, & a Ragamuffin Band",
      artistName: "Rich Mullins",
      releaseDate: "Oct 1993",
      genres: "Christian Folk, Contemporary Christian",
      descriptors: "Reflective, poetic, spiritual, acoustic",
      numberRatings: "2,100",
      averageRating: 4.7,
      numberReviews: 112,
    },
    {
      album: "The World As Best As I Remember It, Vol. 1",
      artistName: "Rich Mullins",
      releaseDate: "Oct 1991",
      genres: "Christian Folk, Acoustic",
      descriptors: "Melodic, introspective, lyrical, worshipful",
      numberRatings: "1,800",
      averageRating: 4.5,
      numberReviews: 95,
    },
    {
      album: "The Great Adventure",
      artistName: "Steven Curtis Chapman",
      releaseDate: "Jun 1992",
      genres: "Contemporary Christian, Pop Rock",
      descriptors: "Uplifting, energetic, adventurous, spiritual",
      numberRatings: "3,400",
      averageRating: 4.8,
      numberReviews: 210,
    },
    {
      album: "Speechless",
      artistName: "Steven Curtis Chapman",
      releaseDate: "Jun 1999",
      genres: "Christian Rock, Pop",
      descriptors: "Emotional, powerful, worshipful, polished",
      numberRatings: "2,900",
      averageRating: 4.6,
      numberReviews: 175,
    },
    {
      album: "Declaration",
      artistName: "Steven Curtis Chapman",
      releaseDate: "Sep 2001",
      genres: "Christian Rock, Inspirational",
      descriptors: "Bold, faith-driven, dynamic, heartfelt",
      numberRatings: "2,500",
      averageRating: 4.7,
      numberReviews: 160,
    },
  ].slice();

/**
 * Artist information expected from calling {@link associateWorks}.
 *
 * @returns {{artist: string, mbid: string, albums: {title:string, releaseDate:Date | null, genres:string[], descriptors:string[], averageRating:number, numberRatings:number, numberReviews: number}[]}} An array of artists
 */
const expectedArtists = () =>
  [
    {
      artist: "Keith Green",
      mbid: "f3b8c9a2-1e4f-4d5a-9c3e-8a7f2b6d4c1e",
      albums: [
        {
          title: "No Compromise",
          releaseDate: new Date("Nov 1978"),
          genres: ["Contemporary Christian", "Gospel"],
          descriptors: ["Piano-driven", "passionate", "spiritual", "heartfelt"],
          averageRating: 4.6,
          numberRatings: 1200,
          numberReviews: 87,
        },
      ],
    },
    {
      artist: "Rich Mullins",
      mbid: "7d2e1b4f-9a3c-4e6f-b2d1-3c9a8f7e5b0d",
      albums: [
        {
          title: "The World As Best As I Remember It, Vol. 1",
          releaseDate: new Date("Oct 1993"),
          genres: ["Christian Folk", "Acoustic"],
          descriptors: ["Melodic", "introspective", "lyrical", "worshipful"],
          averageRating: 4.5,
          numberRatings: 1800,
          numberReviews: 95,
        },
        {
          title: "A Liturgy, a Legacy, & a Ragamuffin Band",
          releaseDate: new Date("Oct 1991"),
          genres: ["Christian Folk", "Contemporary Christian"],
          descriptors: ["Reflective", "poetic", "spiritual", "acoustic"],
          averageRating: 4.7,
          numberRatings: 2100,
          numberReviews: 112,
        },
      ],
    },
    {
      artist: "Steven Curtis Chapman",
      mbid: "c1e2f3a4-5b6d-7e8f-9a0b-1c2d3e4f5a6b",
      albums: [
        {
          title: "The Great Adventure",
          releaseDate: new Date("Jun 1992"),
          genres: ["Contemporary Christian", "Pop Rock"],
          descriptors: ["Uplifting", "energetic", "adventurous", "spiritual"],
          averageRating: 4.8,
          numberRatings: 3400,
          numberReviews: 210,
        },
        {
          title: "Speechless",
          releaseDate: new Date("Jun 1999"),
          genres: ["Christian Rock", "Pop"],
          descriptors: ["Emotional", "powerful", "worshipful", "polished"],
          averageRating: 4.6,
          numberRatings: 2900,
          numberReviews: 175,
        },
        {
          title: "Declaration",
          releaseDate: new Date("Sep 2001"),
          genres: ["Christian Rock", "Inspirational"],
          descriptors: ["Bold", "faith-driven", "dynamic", "heartfelt"],
          averageRating: 4.7,
          numberRatings: 2500,
          numberReviews: 160,
        },
      ],
    },
  ].slice();
