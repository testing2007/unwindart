<?php

namespace Unwindart\Theme;

defined( 'ABSPATH' ) || exit;

function setup(): void {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'woocommerce' );
}

function enqueue_styles(): void {
	wp_enqueue_style( 'unwindart', get_stylesheet_uri(), array(), wp_get_theme()->get( 'Version' ) );
}

add_action( 'after_setup_theme', __NAMESPACE__ . '\\setup' );
add_action( 'wp_enqueue_scripts', __NAMESPACE__ . '\\enqueue_styles' );
