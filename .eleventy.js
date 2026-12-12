module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('mark.svg');
  eleventyConfig.addPassthroughCopy('site.css');
  eleventyConfig.addPassthroughCopy('veyra-progress.js');

  const dates = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
  eleventyConfig.addFilter('displayDate', date => dates.format(date));
  eleventyConfig.addFilter('isoDate', date => date.toISOString().slice(0, 10));

  return {
    htmlTemplateEngine: 'njk',
    pathPrefix: process.env.PAGES_BASE_PATH || '/',
  };
};
