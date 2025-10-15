import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		content,
		splitType,
		animationType,
		delay,
		duration,
		stagger,
		fontSize,
		fontWeight,
		textAlign,
		textColor,
	} = attributes;

	const blockProps = useBlockProps.save( {
		style: {
			textAlign,
			fontSize: `${fontSize}px`,
			fontWeight,
			color: textColor,
		},
		'data-split-type': splitType,
		'data-animation-type': animationType,
		'data-delay': delay,
		'data-duration': duration,
		'data-stagger': stagger,
	} );

	// Strip HTML tags from content for data attribute
	const stripHtml = (html) => {
		const div = document.createElement('div');
		div.innerHTML = html;
		return div.textContent || div.innerText || '';
	};

	const plainText = typeof content === 'string' ? content.replace(/<[^>]*>/g, '') : content;

	return (
		<div { ...blockProps }>
			<div className="split-text-container" data-text={ plainText }>
				{ plainText }
			</div>
		</div>
	);
}
