/** Register custom styles for the button, remove the outline style */

document.addEventListener('DOMContentLoaded', function () {
	wp.plugins.unregisterPlugin('block-directory');
	wp.blocks.unregisterBlockType('core/gallery');
	wp.blocks.unregisterBlockType('core/quote');
	wp.blocks.unregisterBlockType('core/details');
	wp.blocks.unregisterBlockType('core/accordion');
	wp.blocks.unregisterBlockType('core/post-featured-image');
	wp.blocks.unregisterBlockType('carkeek-blocks/button-expand-collapse');
	wp.blocks.registerBlockStyle('core/video', {
		name: 'overlay-caption',
		label: 'Overlay Caption',
	});

	wp.blocks.registerBlockStyle('core/list', {
		name: 'no-bullets',
		label: 'No Bullets',
	});

	wp.blocks.registerBlockStyle('core/heading', {
		name: 'light',
		label: 'Light',
	});

	wp.blocks.registerBlockStyle('core/list', {
		name: 'two-col',
		label: 'Two Column',
	});

	wp.blocks.registerBlockStyle('core/column', {
		name: 'stretch',
		label: 'Stretch Content',
	});

	wp.blocks.registerBlockStyle('carkeek-blocks/custom-archive', {
		name: 'borders',
		label: 'Borders',
	});

	wp.blocks.registerBlockStyle('carkeek-blocks/custom-archive', {
		name: 'table',
		label: 'Table',
	});

	// Remove Core Image Style.
	wp.blocks.unregisterBlockStyle('core/image', 'rounded');

	wp.blocks.unregisterBlockStyle('core/button', 'fill');

	// Remove Core Button Style.
	wp.blocks.unregisterBlockStyle('core/button', 'outline');

	// Remove Core HR Style.
	wp.blocks.unregisterBlockStyle('core/separator', 'dots');
	// Remove Core HR Style.
	wp.blocks.unregisterBlockStyle('core/separator', 'wide');

	wp.blocks.unregisterBlockStyle('core/quote', 'large');

	wp.blocks.registerBlockStyle('core/button', [
		{
			name: 'arrow-link',
			label: 'Call to Action',
		},
	]);

	wp.blocks.registerBlockStyle('core/cover', [
		{
			name: 'page-header',
			label: 'Page Header',
		},
	]);

	wp.blocks.registerBlockStyle('core/cover', [
		{
			name: 'video-background',
			label: 'Video Background',
		},
	]);

	wp.blocks.registerBlockStyle('core/list', [
		{
			name: 'footnotes',
			label: 'Footnotes',
		},
	]);

	wp.blocks.registerBlockStyle('core/paragraph', [
		{
			name: 'subhead',
			label: 'Subhead',
		},
	]);

	wp.blocks.registerBlockStyle('core/heading', [
		{
			name: 'subhead',
			label: 'Subhead',
		},
	]);

	wp.blocks.registerBlockStyle('core/paragraph', [
		{
			name: 'intro-text',
			label: 'Intro Text',
		},
	]);

	wp.blocks.registerBlockStyle('core/columns', [
		{
			name: 'mobile-full',
			label: 'Full Width on Mobile',
		},
	]);

	wp.blocks.registerBlockStyle('core/column', [
		{
			name: 'center-mobile',
			label: 'Center on Mobile',
		},
	]);

	wp.blocks.registerBlockStyle('core/columns', [
		{
			name: 'borders',
			label: 'Borders',
		},
	]);

	wp.blocks.registerBlockStyle('core/columns', [
		{
			name: 'reverse-mobile',
			label: 'Reverse on Mobile',
		},
	]);

	wp.blocks.registerBlockStyle('core/cover', [
		{
			name: 'has-content-flag',
			label: 'Has Content Flag',
		},
	]);

	wp.blocks.registerBlockStyle('core/media-text', [
		{
			name: 'stacked',
			label: 'Stacked',
		},
	]);


	wp.blocks.registerBlockVariation('core/buttons', {
		name: 'buttons-cta',
		title: 'Call to Action',
		icon: 'arrow-right-alt2',
		attributes: { layout: { type: 'flex' } },
		innerBlocks: [['core/button', { className: 'is-style-arrow-link' }]],
		scope: ['inserter'],
		keywords: ['button', 'call', 'cta', 'action'],
	});

	wp.blocks.registerBlockVariation('core/media-text', {
		name: 'media-text-standard',
		title: 'Media Text',
		icon: 'align-pull-left',
		isDefault: true,
		innerBlocks: [
			['core/heading', {}],
			['core/paragraph', { fontSize: 'default' }],
			[
				'core/buttons',
				{},
				[['core/button', { className: 'is-style-arrow-link' }]],
			],
		],
		attributes: {
			align: 'wide',
			verticalAlignment: 'top',
			imageFill: true,
			linkDestination: 'none',
		},
		scope: ['inserter'],
		keywords: ['image', 'media-text'],
	});

	wp.blocks.registerBlockVariation('core/media-text', {
		name: 'media-text-stacked',
		title: 'Media Text - Stacked',
		icon: 'align-wide',
		innerBlocks: [
			['core/heading', {}],
			['core/paragraph', { fontSize: 'default' }],
			[
				'core/buttons',
				{},
				[['core/button', { className: 'is-style-arrow-link' }]],
			],
		],
		attributes: {
			className: 'is-style-stacked',
			imageFill: true,
			ckShowPhotoCredit: true,
		},
		scope: ['inserter'],
		keywords: ['image', 'media-text'],
	});

	wp.blocks.registerBlockVariation('core/group', {
		name: 'group',
		title: 'Group',
		isDefault: true,
		attributes: { layout: { inherit: true } },
		scope: ['inserter'],
		keywords: ['group'],
	});

	wp.blocks.registerBlockVariation('core/group', {
		name: 'section',
		title: 'Section',
		isDefault: true,
		attributes: {
			layout: { inherit: true },
			className: 'section',
		},
		innerBlocks: [
			['core/heading', { }],
			[
				'core/paragraph',
				{
					fontSize: 'default',
				},
			],
		],
		scope: ['inserter'],
		keywords: ['section', 'group', 'columns'],
	});

	wp.blocks.registerBlockVariation('core/group', {
		name: 'section-dark',
		title: 'Section - Dark Background',
		isDefault: true,
		attributes: {
			layout: { inherit: true },
			align: 'full',
			backgroundColor: 'primary',
			className: 'section',
		},
		innerBlocks: [
			['core/heading', { }],
			[
				'core/paragraph',
				{
					fontSize: 'default',
				},
			],
		],
		scope: ['inserter'],
		keywords: ['section', 'group', 'columns'],
	});

	wp.blocks.registerBlockVariation('core/group', {
		name: 'section-light',
		title: 'Section - Light Background',
		isDefault: true,
		attributes: {
			layout: { inherit: true },
			align: 'full',
			backgroundColor: 'grey-light',
			className: 'section',
			style: {
				border: {
					top: {
						color: 'var:preset|color|grey-med',
						width: '1px',
					},
					right: {

					},
					bottom: {
						color: 'var:preset|color|grey-med',
						width: '1px',
					},
					left: {

					},
				}
			}
		},
		innerBlocks: [
			['core/heading', { }],
			[
				'core/paragraph',
				{
					fontSize: 'default',
				},
			],
		],
		scope: ['inserter'],
		keywords: ['section', 'group', 'light', 'columns'],
	});
	wp.blocks.unregisterBlockVariation( 'core/cover', 'cover' );
	wp.blocks.registerBlockVariation('core/cover', {
		isDefault: true,
		attributes: {
			layout: { inherit: true },
			align: 'full',
			dimRatio: 10,
			sizeSlug: 'full',
			overlayColor: 'contrast',
			isUserOverlayColor: true,
		},
		innerBlocks: [
			[
				'core/paragraph',
				{
					fontSize: 'default',
					align: 'center',
				},
			],
		],
		scope: ['inserter', 'block', 'transform'],
	});

	wp.blocks.registerBlockVariation('core/group', {
		name: 'page-intro',
		title: 'Page Intro',
		isDefault: true,
		attributes: {
			layout: { inherit: true },
			align: 'full',
			style: {

			},
			className: 'page-intro',
		},
		innerBlocks: [
			[
				'core/paragraph',
				{
					fontSize: 'large',
					className: 'is-style-intro-text',
				},
			],
		],
		scope: ['inserter'],
		keywords: ['intro', 'page-intro'],
	});

	wp.blocks.registerBlockVariation('core/spacer', {
		name: 'spacer',
		title: 'Spacer',
		isDefault: true,
		attributes: { height: '36px' },
		scope: ['inserter'],
	});

	wp.blocks.registerBlockVariation('core/separator', {
		name: 'separator',
		title: 'Separator',
		isDefault: true,
		attributes: {},
		scope: ['inserter'],
		keywords: ['hr', 'separator'],
	});

	wp.blocks.registerBlockVariation('carkeek-blocks/extended-gallery', {
		name: 'logo-grid',
		title: 'Logo Grid',
		attributes: {
			"columnsMobile": 2,
			"columnsTablet": 3,
			"containImages": true,
			"imageHeight": 250,
			"imageWidth": 250,
			"columnGap": 5
		},
		scope: ['inserter'],
		keywords: ['logo', 'grid', 'image'],
	});
	wp.blocks.registerBlockVariation('carkeek-blocks/extended-gallery', {
		name: 'image-carousel',
		title: 'Image Carousel',
		attributes: {
			"displayAs": "carousel",
			"linkImages": "lightbox",
			"showCaptions": true,
			"overlayCaptions": false,
			"autoPlay": false,
			"slidesToShow": 3,
			"slidesToScroll": 3,
			"slidesToShowMobile": 2,
			"slidesToScrollMobile": 2,
			"slidesToShowTablet": 3,
			"slidesToScrollTablet": 3,
		},
		scope: ['inserter'],
		keywords: ['image', 'carousel'],
	});
	wp.blocks.registerBlockVariation('carkeek-blocks/extended-gallery', {
		name: 'image-slider',
		title: 'Image Slider',
		attributes: {
			"displayAs": "carousel",
			"columnGap": 0,
			"thumbSize": "full",
			"cropImages": true,
			"showPlayButton": true,
			"showArrows": false,
			"align": "full",
			"autoPlay": true,
			"slidesToShow": 1,
			"slidesToScroll": 1,
			"slidesToShowMobile": 1,
			"slidesToScrollMobile": 1,
			"slidesToShowTablet": 1,
			"slidesToScrollTablet": 1,
		},
		scope: ['inserter'],
		keywords: ['image', 'slider', 'gallery'],
	});
	wp.blocks.registerBlockVariation('carkeek-blocks/accordion', {
		name: 'accordion',
		title: 'Accordion',
		isDefault: true,
		attributes: {
			"expandIcon": "plus",
			"isFAQ": true
		},
		scope: ['inserter'],
		keywords: ['accordion', 'faq'],
	});
});

//Set the defaults on core blocks that we want to modify.
function setBlockDefaults(settings, name) {
	if (name === 'core/separator') {
		if (settings.supports) {
			settings.supports.align = ['wide', 'full'];
		} else {
			settings.supports = {
				align: ['wide', 'full'],
			};
		}
	} else if (name === 'core/media-text') {
		settings.attributes.align.default = '';
	}

	return settings;
}

wp.hooks.addFilter('blocks.registerBlockType', 'wprig-theme', setBlockDefaults);
