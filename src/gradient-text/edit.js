/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, RichText, InspectorControls, ColorPalette } from '@wordpress/block-editor';
import { PanelBody, RangeControl, SelectControl, ToggleControl, Button } from '@wordpress/components';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';
import GradientText from './components/GradientText';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @param {Object}   props               Properties passed to the function.
 * @param {Object}   props.attributes    Available block attributes.
 * @param {Function} props.setAttributes Function that updates individual attributes.
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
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

	const blockProps = useBlockProps( {
		style: {
			textAlign,
			fontSize: `${fontSize}px`,
			fontWeight,
			lineHeight,
			letterSpacing: `${letterSpacing}px`,
			textTransform,
		},
	} );

	// Update a specific gradient color
	const updateColor = ( index, color ) => {
		const newColors = [ ...gradientColors ];
		newColors[index] = color;
		setAttributes( { gradientColors: newColors } );
	};

	// Add a new color to the gradient
	const addColor = () => {
		setAttributes( {
			gradientColors: [ ...gradientColors, '#4079ff' ]
		} );
	};

	// Remove a color from the gradient
	const removeColor = ( index ) => {
		if ( gradientColors.length > 2 ) {
			const newColors = gradientColors.filter( ( _, i ) => i !== index );
			setAttributes( { gradientColors: newColors } );
		}
	};

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Gradient Settings', 'beautiful-blocks' ) }>
					{ gradientColors.map( ( color, index ) => (
						<div key={ index } style={ { marginBottom: '8px' } }>
							<div style={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' } }>
								<strong style={ { fontSize: '11px', fontWeight: 500 } }>
									{ __( 'Color', 'beautiful-blocks' ) } { index + 1 }
								</strong>
								{ gradientColors.length > 2 && (
									<Button
										isSmall
										isDestructive
										onClick={ () => removeColor( index ) }
									>
										{ __( 'Remove', 'beautiful-blocks' ) }
									</Button>
								) }
							</div>
							<ColorPalette
								value={ color }
								onChange={ ( newColor ) => updateColor( index, newColor ) }
								clearable={ false }
							/>
						</div>
					) ) }
					<Button
						variant="secondary"
						onClick={ addColor }
						style={ { width: '100%' } }
					>
						{ __( 'Add Color', 'beautiful-blocks' ) }
					</Button>
				</PanelBody>
				<PanelBody title={ __( 'Animation', 'beautiful-blocks' ) }>
					<RangeControl
						label={ __( 'Animation Speed (seconds)', 'beautiful-blocks' ) }
						value={ animationSpeed }
						onChange={ ( value ) =>
							setAttributes( { animationSpeed: value } )
						}
						min={ 1 }
						max={ 20 }
						step={ 0.5 }
					/>
					<ToggleControl
						label={ __( 'Show Animated Border', 'beautiful-blocks' ) }
						checked={ showBorder }
						onChange={ ( value ) =>
							setAttributes( { showBorder: value } )
						}
					/>
				</PanelBody>
				<PanelBody title={ __( 'Typography', 'beautiful-blocks' ) }>
					<RangeControl
						label={ __( 'Font Size', 'beautiful-blocks' ) }
						value={ fontSize }
						onChange={ ( value ) =>
							setAttributes( { fontSize: value } )
						}
						min={ 12 }
						max={ 120 }
					/>
					<RangeControl
						label={ __( 'Font Weight', 'beautiful-blocks' ) }
						value={ fontWeight }
						onChange={ ( value ) =>
							setAttributes( { fontWeight: value } )
						}
						min={ 100 }
						max={ 900 }
						step={ 100 }
					/>
					<RangeControl
						label={ __( 'Line Height', 'beautiful-blocks' ) }
						value={ lineHeight }
						onChange={ ( value ) =>
							setAttributes( { lineHeight: value } )
						}
						min={ 0.5 }
						max={ 3 }
						step={ 0.1 }
					/>
					<RangeControl
						label={ __( 'Letter Spacing (px)', 'beautiful-blocks' ) }
						value={ letterSpacing }
						onChange={ ( value ) =>
							setAttributes( { letterSpacing: value } )
						}
						min={ -5 }
						max={ 20 }
						step={ 0.5 }
					/>
					<SelectControl
						label={ __( 'Text Transform', 'beautiful-blocks' ) }
						value={ textTransform }
						options={ [
							{ label: __( 'None', 'beautiful-blocks' ), value: 'none' },
							{ label: __( 'Uppercase', 'beautiful-blocks' ), value: 'uppercase' },
							{ label: __( 'Lowercase', 'beautiful-blocks' ), value: 'lowercase' },
							{ label: __( 'Capitalize', 'beautiful-blocks' ), value: 'capitalize' },
						] }
						onChange={ ( value ) =>
							setAttributes( { textTransform: value } )
						}
					/>
					<SelectControl
						label={ __( 'Text Alignment', 'beautiful-blocks' ) }
						value={ textAlign }
						options={ [
							{ label: __( 'Left', 'beautiful-blocks' ), value: 'left' },
							{ label: __( 'Center', 'beautiful-blocks' ), value: 'center' },
							{ label: __( 'Right', 'beautiful-blocks' ), value: 'right' },
						] }
						onChange={ ( value ) =>
							setAttributes( { textAlign: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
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
					<RichText
						tagName="span"
						value={ content }
						onChange={ ( value ) => setAttributes( { content: value } ) }
						placeholder={ __( 'Add your gradient text...', 'beautiful-blocks' ) }
						style={ { fontSize: 'inherit', fontWeight: 'inherit' } }
					/>
				</GradientText>
			</div>
		</>
	);
}
