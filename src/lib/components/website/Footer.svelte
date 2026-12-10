<script lang="ts">
  import { Footer, FooterCopyright, FooterLinkGroup, FooterLink, FooterBrand, FooterIcon } from "flowbite-svelte";
  import { FacebookSolid, GithubSolid,InstagramSolid, DiscordSolid, TwitterSolid } from "flowbite-svelte-icons";
    import logo from "#lib/assets/logo2.png"
</script>

<Footer footerType="socialmedia" class="bg-[#F7F7F7]">
	<div class="md:flex md:justify-between">
		<div class="mb-8 md:mb-0 footer-logo">
			<FooterBrand href="/" src={logo} alt="Derma Glow Logo" />
		</div>

		<div class="flex flex-col gap-8 sm:flex-row sm:gap-12">
			<div>
				<h2 class="mb-4 text-sm font-semibold uppercase text-gray-900 dark:text-white">Contact Us</h2>
    			<FooterLinkGroup class="flex flex-col">
					<FooterLink class="mb-3">
						<span class="inline-flex items-center gap-2">
							<FacebookSolid class="h-5 w-5 shrink-0" />
							Facebook
						</span>
					</FooterLink>

					<FooterLink class="mb-3">
						<span class="inline-flex items-center gap-2">
							<InstagramSolid class="h-5 w-5 shrink-0" />
							Instagram
						</span>
					</FooterLink>

					<FooterLink class="mb-3">
						<span class="inline-flex items-center gap-2">
							<TwitterSolid class="h-5 w-5 shrink-0" />
							Twitter
						</span>
					</FooterLink>
    			</FooterLinkGroup>
			</div>

			<div>
				<h2 class="mb-4 text-sm font-semibold uppercase text-gray-900 dark:text-white">Resources</h2>
				<FooterLinkGroup class="flex flex-col">
					<FooterLink class="mb-3" href="/">Home</FooterLink>
					<FooterLink class="mb-3" href="/">Shop</FooterLink>
					<FooterLink class="mb-3" href="/">About Us</FooterLink>
				</FooterLinkGroup>
			</div>
		</div>
	</div>

  	<hr class="my-6 border-gray-200 sm:mx-auto lg:my-8 dark:border-gray-700" />

  	<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    	<FooterCopyright href="/" by="Derma Glow" />
  	</div>
</Footer>

<style>
    :global(.footer-logo img) {
        width: 200px !important;
        height: auto !important;
        max-width: none !important;
    }
</style>