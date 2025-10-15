<?php
// This file is generated. Do not modify it manually.
return array(
	'beautiful-blocks' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'beautiful-blocks/beautiful-blocks',
		'version' => '0.1.0',
		'title' => 'Beautiful Blocks',
		'category' => 'beautiful-blocks',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'beautiful-blocks',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'gradient-text' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'beautiful-blocks/gradient-text',
		'version' => '0.1.0',
		'title' => 'Gradient Text',
		'category' => 'beautiful-blocks',
		'icon' => 'admin-customizer',
		'description' => 'Create beautiful animated text with gradient effects',
		'example' => array(
			
		),
		'attributes' => array(
			'content' => array(
				'type' => 'string',
				'source' => 'html',
				'selector' => 'span',
				'default' => 'Beautiful Gradient Text'
			),
			'gradientColors' => array(
				'type' => 'array',
				'default' => array(
					'#40ffaa',
					'#4079ff',
					'#40ffaa',
					'#4079ff',
					'#40ffaa'
				)
			),
			'animationSpeed' => array(
				'type' => 'number',
				'default' => 8
			),
			'showBorder' => array(
				'type' => 'boolean',
				'default' => false
			),
			'fontSize' => array(
				'type' => 'number',
				'default' => 48
			),
			'fontWeight' => array(
				'type' => 'number',
				'default' => 700
			),
			'lineHeight' => array(
				'type' => 'number',
				'default' => 1.2
			),
			'letterSpacing' => array(
				'type' => 'number',
				'default' => 0
			),
			'textTransform' => array(
				'type' => 'string',
				'default' => 'none'
			),
			'textAlign' => array(
				'type' => 'string',
				'default' => 'center'
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'textdomain' => 'beautiful-blocks',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	),
	'split-text' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'beautiful-blocks/split-text',
		'version' => '0.1.0',
		'title' => 'Split Text',
		'category' => 'beautiful-blocks',
		'icon' => 'text',
		'description' => 'Animated split text with staggered character or word animations',
		'example' => array(
			
		),
		'attributes' => array(
			'content' => array(
				'type' => 'string',
				'source' => 'html',
				'selector' => '.split-text-container',
				'default' => 'Beautiful Split Text Animation'
			),
			'splitType' => array(
				'type' => 'string',
				'default' => 'chars'
			),
			'animationType' => array(
				'type' => 'string',
				'default' => 'fadeUp'
			),
			'delay' => array(
				'type' => 'number',
				'default' => 50
			),
			'duration' => array(
				'type' => 'number',
				'default' => 600
			),
			'stagger' => array(
				'type' => 'boolean',
				'default' => true
			),
			'fontSize' => array(
				'type' => 'number',
				'default' => 48
			),
			'fontWeight' => array(
				'type' => 'number',
				'default' => 700
			),
			'textAlign' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#000000'
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'textdomain' => 'beautiful-blocks',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
