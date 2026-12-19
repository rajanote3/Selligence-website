# Selligence website releases

[GitHub main](https://github.com/rajanote3/Selligence-website/tree/main) holds the approved source. [Selligence](https://selligence.com.au) remains on its existing host. A merge does not publish the site.

## Change and review

1. Start a branch from current main. Edit service content in services.cjs and homepage HTML, assets and checks together. Never commit hosting credentials, verification values or private client documents.
2. Run `node check.cjs` with Node 20 or newer. If inline JavaScript changes, update its SHA-256 in both index.html and _headers using LF line endings.
3. Preview at phone and desktop widths. Check navigation, six generated service pages, skills links, four scenarios, email draft and copy controls and PDF. Describe the change and test results in a pull request.
4. Merge after review. Record the full main commit ID for deployment.

## Publish and verify

1. From a clean checkout of that commit run `node release.cjs`. This checks the site and writes only the public site assets to a new folder outside the repository.
2. Use the printed folder as the input for the existing Selligence hosting project's dist directory. Preserve the Google verification file in the hosting project and keep it out of the public repository. Preserve its hosting configuration, domain mappings and access settings. Review the diff and publish through the existing host.
3. Verify both HTTPS addresses, download Capabilities.pdf and check the scenarios. Compare the page source with the approved HTML allowing for scripts appended by the host. Record the hosting version and commit together in the release notes.
4. If a release fails, restore the prior working hosting version, revert the change through a reviewed GitHub pull request and verify again.
