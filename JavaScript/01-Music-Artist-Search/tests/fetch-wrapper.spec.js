import {
  describe,
  it,
  expect,
  vi,
  beforeAll,
  afterEach,
  afterAll,
} from "vitest";
import Network from "./test-network/index";
import { server } from "./test-network/node";
import { fetchJsonCollection } from "../js/utils/fetch-wrappers";

describe("fetchWrappers.js fetchJsonCollection() function", () => {
  beforeAll(() => {
    server.listen({ onUnhandledRequest: "error" });
  });
  afterEach(() => {
    server.events.removeAllListeners();
    server.resetHandlers();
  });

  afterAll(() => {
    server.close();
    vi.restoreAllMocks();
  });

  it("should accept a 200 `ok` status for a JSON array", async () => {
    await expect(
      fetchJsonCollection(Network.goodJsonArrayResponse)
    ).resolves.toEqual(expect.arrayContaining([]));
  });

  it("should reject a bad 404 server response", async () => {
    await expect(
      fetchJsonCollection(Network.badServer_404_Response)
    ).rejects.toBeInstanceOf(Error);
    await expect(
      fetchJsonCollection(Network.badServer_404_Response)
    ).rejects.toEqual(
      expect.objectContaining({ message: "HTTP error! Status: 404" })
    );
  });

  it("should reject a bad 500 server response", async () => {
    await expect(
      fetchJsonCollection(Network.badServer_500_Response)
    ).rejects.toBeInstanceOf(Error);
    await expect(
      fetchJsonCollection(Network.badServer_500_Response)
    ).rejects.toEqual(
      expect.objectContaining({ message: "HTTP error! Status: 500" })
    );
  });

  it("should reject a non-JSON response", async () => {
    await expect(
      fetchJsonCollection(Network.nonJsonResponse)
    ).rejects.toBeInstanceOf(Error);
    await expect(fetchJsonCollection(Network.nonJsonResponse)).rejects.toEqual(
      expect.objectContaining({ message: "Expected JSON response" })
    );
  });

  it("should reject a non-array JSON response", async () => {
    await expect(
      fetchJsonCollection(Network.jsonObjectResponse)
    ).rejects.toBeInstanceOf(Error);
    await expect(
      fetchJsonCollection(Network.jsonObjectResponse)
    ).rejects.toEqual(
      expect.objectContaining({ message: "Expected JSON array" })
    );
  });
});
