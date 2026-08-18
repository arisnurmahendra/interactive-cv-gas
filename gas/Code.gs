function doGet() {
  var template = HtmlService.createTemplateFromFile("views/Index");
  template.include = function(filename) {
    return HtmlService.createHtmlOutputFromFile(filename).getContent();
  };
  return template
    .evaluate()
    .setTitle("Curriculum Vitae - Professional Profile")
    .addMetaTag("viewport", "width=device-width, initial-scale=1")
    .setFaviconUrl(
      "https://az-icons.com/export/icons/28b71f7042e62b804dd69765d0101874.png",
    )
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}