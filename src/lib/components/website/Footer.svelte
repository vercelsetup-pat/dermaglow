<script lang="ts">
  import { Footer, FooterCopyright, FooterLinkGroup, FooterLink, FooterBrand, FooterIcon } from "flowbite-svelte";
  import { FacebookSolid, GithubSolid, DiscordSolid, TwitterSolid } from "flowbite-svelte-icons";
    import logo from "#lib/assets/logo2.png"
</script>

<Footer footerType="socialmedia" class="bg-[#F7F7F7]">
  <div class="md:flex md:justify-between ">
    <div class="mb-6 md:mb-0">
        <FooterBrand href="https://flowbite.com" src={logo} alt="Flowbite Logo"  />
    </div>
    <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-6">
      <div>
        <h2 class="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Contact Us</h2>
        <FooterLinkGroup>
            <FooterLink class="mb-4" href="/">Dermaglowng@gmail.com</FooterLink>
            <FooterLink class="mb-4" href="/">@dermaglowng</FooterLink>
            <FooterLink class="mb-4" href="/">07045066497</FooterLink>
        </FooterLinkGroup>
      </div>
      <div>
        <h2 class="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Links</h2>
        <FooterLinkGroup>
          <FooterIcon href="/">
            <FacebookSolid class="h-5 w-5 text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white" />
        </FooterIcon>
          <FooterLink class="mb-4" href="/">Terms & Conditions</FooterLink>
        </FooterLinkGroup>
      </div>
    </div>
  </div>
  <hr class="my-6 border-gray-200 sm:mx-auto lg:my-8 dark:border-gray-700" />
  <div class="items-center justify-between">
    <FooterCopyright href="/" by="SoftwareFactory™" />
  </div>
</Footer>