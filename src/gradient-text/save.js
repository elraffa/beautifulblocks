/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, RichText } from '@wordpress/block-editor';
import GradientText from './components/GradientText';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @param {Object} props            Properties passed to the function.
 * @param {Object} props.attributes Available block attributes.
 * @return {Element} Element to render.
 */
export default function save( { attributes } ) {
	const {
		content,
		gradientColors,
		animationSpeed,
		showBorder,
		fontSize,
		fontWeight,
		lineHeight,
		letterSpacing,
		textTransform,
		textAlign,
	} = attributes;

	const blockProps = useBlockProps.save( {
		style: {
			textAlign,
			fontSize: `${fontSize}px`,
			fontWeight,
			lineHeight,
			letterSpacing: `${letterSpacing}px`,
			textTransform,
		},
	} );

	return (
		<div { ...blockProps }>
			<GradientText
				colors={ gradientColors }
				animationSpeed={ animationSpeed }
				showBorder={ showBorder }
				className="custom-font-weight"
				style={ {
					fontWeight,
					lineHeight,
					letterSpacing: `${letterSpacing}px`,
					textTransform
				} }
			>
				<RichText.Content
					tagName="span"
					value={ content }
				/>
			</GradientText>
		</div>
	);
}
