/**
* Class ComponentCreateUserView  of Backbone
* @author TuProyecto || @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ComponentCreateUserView = Backbone.View.extend({

      	el: 'body',
        templateCreateUser: _.template( ($('#create-user-tpl').html() || '') ),
		events: {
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

		onModalUserCreate: function(e) {
            e.preventDefault();
            var _this = this;
console.log('por acá');

            // Render template
            this.$modalComponent.find('.modal-title').html( $(e.target).attr('data-title') );
            this.$modalComponent.find('.content-modal').html( this.templateCreateUser );

            this.ready();
			this.$modalComponent.modal('show');
		},

		setUser: function(e) {
			e.preventDefault();

	        var data = this.userListSearchTable.row( $(e.currentTarget).parents('tr') ).data();

			this.$inputContent.val( data.correo_electronico );
			this.$inputName.val( data.nombre_usuario );

			this.$modalComponent.modal('hide');
		},

		clear: function(e) {
			e.preventDefault();

            this.$searchNombre.val('');
            this.$searchEmail.val('');
            this.$searchNickname.val('');
            this.$searchCity.select2('val', '');

		},

		emailChanged: function(e) {
			var _this = this;

			this.$inputContent = $(e.currentTarget);
			this.$inputName = this.$("#"+$(e.currentTarget).attr("data-name"));
			this.$wraperConten = this.$("#users-search-toggle");

			var userSearch = this.$inputContent.val(),
                role = $(e.currentTarget).attr("data-role");

            // Before eval clear data
            this.$inputName.val('');

			if(!_.isUndefined(userSearch) && !_.isNull(userSearch) && userSearch != '') {
				// Get user
	            $.ajax({
	                url: window.Misc.urlFull(Route.route('usuario.valid.email')),
	                type: 'GET',
	                data: { email: userSearch, role: role },
	                beforeSend: function() {
						_this.$inputName.val('');
	                    window.Misc.setSpinner( _this.$wraperConten );
	                }
	            })
	            .done(function(resp) {

	                window.Misc.removeSpinner({
                        'wrap': this.$wraperConten,
        				'direct': false
                    });

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                            listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    _.extend(_this.configAlert, config);

	                if(resp.success) {
	                    if(!_.isUndefined(resp.labelname+' '+resp.labellastname) && !_.isNull(resp.labelname+' '+resp.labellastname)){
							_this.$inputName.val(resp.labelname+' '+resp.labellastname);
	                    }
                    }else {
                        window.Misc.showAlertBox( _this.configAlert );
                        _this.$inputContent.val('');
                    }
	            });
	     	}
		},

        /**
        * fires libraries js
        */
        ready: function () {
            // to fire plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();
        }
    });


})(jQuery, this, this.document);
