/**
* Class GlobalView  of Backbone
* @author KOI || @dropecamargo
* @link http://koi-ti.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.GlobalView = Backbone.View.extend({

		el: 'body',
		templateCreateUser: _.template( ($('#create-user-tpl').html() || '') ),
		events: {
			'click #menu_toggle': 'clickSidebar',
			'click .btn-create': 'onModalUserCreate'
		},

        /**
        * Constructor Method
        */
		initialize: function() {
			// Initialize
            this.$modalComponent = this.$('#modal-form-search');

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
		},

		/**
        * fires libraries js
        */
	   ready: function () {
			// to fire plugins
			if(typeof window.initComponent.select2Trigger == 'function' ){
				window.initComponent.select2Trigger();
			}
		},	

		clickSidebar: function(e) {
			e.preventDefault();

			var expiration = new Date();
			expiration.setFullYear(expiration.getFullYear() + 1);

			// Create or update the cookie:
			document.cookie = "menu_toggle=" + (this.$el.hasClass('nav-md') ? 'nav-md' : 'nav-sm') + "; path=/; expires=" + expiration.toUTCString();
		},

		onModalUserCreate: function(e) {
            e.preventDefault();

            // Render template
			this.$modalComponent.find('.modal-title').html( $(e.target).attr('data-title') );
			
			this.userCreateEditView = new app.UserCreateEditView();
			console.log('entra: ', this.userCreateEditView );

            this.$modalComponent.find('.content-modal').html( this.userCreateEditView.render() );

            this.ready();
			this.$modalComponent.modal('show');
		},
    });


})(jQuery, this, this.document);
