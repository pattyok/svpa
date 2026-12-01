<?php
/**
 * Template part for displaying a post
 *
 * @package wp_rig
 */

namespace WP_Rig\WP_Rig;

?>


<article id="post-<?php the_ID(); ?>" <?php post_class( 'entry page-content single-entry' ); ?>>


		<div class="entry-header">
			<div class="entry-title">
				<?php
				echo '<h1>' . wp_kses_post( get_the_title() ) . '</h1>';
				?>
			</div>
			<?php if ( get_post_type() === 'post' ) : ?>
			<div class="entry-meta">
				<div class="entry-details">

					<?php

					$byline = '';
					if ( function_exists( 'get_field' ) ) :
						if ( ! empty( get_field( 'post_byline' ) ) ) :
							$byline = get_field( 'post_byline' );
						endif;
					endif;
					?>
					<?php if ( ! empty( $byline ) ) : ?>
						<div class="entry-byline">

							<span class="meta-label">By:</span>
							<?php echo wp_kses_post( $byline ); ?>

						</div>
					<?php endif; ?>
					<div class="entry-date">Published: <?php the_date(); ?></div>

				</div>
				<?php wp_rig()->make_social_share_links( true ); ?>

			</div>
			<?php endif; ?>
		</div>
		<?php
		if ( has_post_thumbnail() ) :
			$hide_image = filter_var( get_post_meta( $post->ID, '_carkeekblocks_featuredimage_hidden', true ), FILTER_VALIDATE_BOOLEAN );
			if ( ! $hide_image ) :
				?>
				<div class="page-content-featured">
					<?php get_template_part( 'template-parts/content/entry-thumbnail', get_post_type(), array( 'is_header' => false, 'include_caption' => true ) ); ?>
				</div> <!-- .page-content-featured -->
				<?php
			endif;
		endif;
		?>


	<?php
	get_template_part( 'template-parts/content/entry-content', get_post_type() );
	?>



</article><!-- #post-<?php the_ID(); ?> -->


<?php if ( ! empty( block_template_part( get_post_type() . '-footer' ) ) ) : ?>

	<?php
	block_template_part( get_post_type() . '-footer' );
	?>

<?php endif; ?>
