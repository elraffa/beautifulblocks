import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, RangeControl, SelectControl, ToggleControl, ColorPicker } from '@wordpress/components';
import './editor.scss';
import SplitText from './components/SplitText';

export default function Edit( { attributes, setAttributes } ) {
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

	const blockProps = useBlockProps( {
		style: {
			textAlign,
			fontSize: `${fontSize}px`,
			fontWeight,
			color: textColor,
		},
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Split Settings', 'beautiful-blocks' ) }>
					<SelectControl
						label={ __( 'Split Type', 'beautiful-blocks' ) }
						value={ splitType }
						options={ [
							{ label: __( 'Characters', 'beautiful-blocks' ), value: 'chars' },
							{ label: __( 'Words', 'beautiful-blocks' ), value: 'words' },
							{ label: __( 'Lines', 'beautiful-blocks' ), value: 'lines' },
						] }
						onChange={ ( value ) =>
							setAttributes( { splitType: value } )
						}
					/>
					<SelectControl
						label={ __( 'Animation Type', 'beautiful-blocks' ) }
						value={ animationType }
						options={ [
							{ label: __( 'Fade Up', 'beautiful-blocks' ), value: 'fadeUp' },
							{ label: __( 'Fade In', 'beautiful-blocks' ), value: 'fadeIn' },
							{ label: __( 'Slide Up', 'beautiful-blocks' ), value: 'slideUp' },
							{ label: __( 'Scale', 'beautiful-blocks' ), value: 'scale' },
							{ label: __( 'Rotate', 'beautiful-blocks' ), value: 'rotate' },
						] }
						onChange={ ( value ) =>
							setAttributes( { animationType: value } )
						}
					/>
					<RangeControl
						label={ __( 'Stagger Delay (ms)', 'beautiful-blocks' ) }
						value={ delay }
						onChange={ ( value ) =>
							setAttributes( { delay: value } )
						}
						min={ 0 }
						max={ 200 }
						step={ 10 }
					/>
					<RangeControl
						label={ __( 'Animation Duration (ms)', 'beautiful-blocks' ) }
						value={ duration }
						onChange={ ( value ) =>
							setAttributes( { duration: value } )
						}
						min={ 200 }
						max={ 2000 }
						step={ 100 }
					/>
					<ToggleControl
						label={ __( 'Enable Stagger', 'beautiful-blocks' ) }
						checked={ stagger }
						onChange={ ( value ) =>
							setAttributes( { stagger: value } )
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
					<p style={{ marginBottom: '8px', fontWeight: 500 }}>
						{ __( 'Text Color', 'beautiful-blocks' ) }
					</p>
					<ColorPicker
						color={ textColor }
						onChange={ ( value ) =>
							setAttributes( { textColor: value } )
						}
						enableAlpha
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<RichText
					tagName="div"
					value={ content }
					onChange={ ( value ) => setAttributes( { content: value } ) }
					placeholder={ __( 'Add your split text...', 'beautiful-blocks' ) }
					className="split-text-editor"
				/>
			</div>
		</>
	);
}
