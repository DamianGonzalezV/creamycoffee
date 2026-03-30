export default class AbstractViews {
  constructor() {}

  setTitle(title) {
    document.title = title;
  }

  async getHtml() {
    return "";
  }
}
