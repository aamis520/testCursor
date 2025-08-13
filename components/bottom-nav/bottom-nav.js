Component({
  properties: {
    active: { type: String, value: 'home' }
  },
  methods: {
    onTap(e) {
      const key = e.currentTarget.dataset.key;
      this.triggerEvent('change', key);
    }
  }
});