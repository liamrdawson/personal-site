import { defineQuery } from "groq";

export const POSTS_QUERY = defineQuery(`*[
	_type == "post" && defined(slug.current)
] | order(publishedAt desc) {
	_id,
	title,
	"slug": slug.current,
	publishedAt
}`);

// Body items are projected field by field so the result is plain,
// serialisable JSON that can cross the server function boundary.
export const POST_QUERY = defineQuery(`*[
	_type == "post" && slug.current == $slug
][0] {
	_id,
	title,
	description,
	publishedAt,
	mainImage { alt, asset, crop, hotspot },
	body[] {
		_type == "block" => { ... },
		_type == "code" => { ... },
		_type == "image" => { _type, _key, alt, asset, crop, hotspot },
		_type == "gallery" => {
			_type,
			_key,
			display,
			images[] { _type, _key, alt, asset, crop, hotspot }
		}
	}
}`);

export const ABOUT_QUERY = defineQuery(`*[_id == "about"][0] {
	description,
	photos[] { _key, alt, asset, crop, hotspot },
	body[] {
		_type == "block" => { ... },
		_type == "code" => { ... },
		_type == "image" => { _type, _key, alt, asset, crop, hotspot },
		_type == "gallery" => {
			_type,
			_key,
			display,
			images[] { _type, _key, alt, asset, crop, hotspot }
		}
	}
}`);
