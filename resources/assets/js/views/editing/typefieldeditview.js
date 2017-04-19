/**
* Class TypeFieldEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.TypeFieldEditView = Backbone.View.extend({
        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-type-field-tpl').html() || '') ),
		events: {
            'submit .form-edit-type-field' : 'onEditForm',
            'keydown .edit-field-text'     : 'revertOnEscape'
		},
		parameters: {
            attrField: '',
			typeField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {
            this.setElement(this.el);

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

            // delegate events
            if( this.parameters.typeField == 'datepicker' ) {
                this.events['change .edit-field-text'] = 'onEditForm';
                this.events['apply.daterangepicker .edit-field-text'] = 'onEditForm';
            }
            if( this.parameters.typeField != 'datepicker' ) {
                this.events['blur .edit-field-text'] = 'onEditForm';
            }
            this.undelegateEvents();
            this.delegateEvents( this.events );

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;
            attributes['typeField'] = this.parameters.typeField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('.form-edit-type-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();

            var typeMessage, message;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            var data = window.Misc.formToJson( this.$formEdit );

            // if the value was not modified
            if( window.Misc.trim(data[this.parameters.attrField]) == window.Misc.trim(this.model.get(this.parameters.attrField)) && this.$formEdit.parsley().isValid() ){
                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {

                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts){
                    if(resp.success) {
                        message = resp.message;
                        typeMessage = 'success';
                    }else {
                        message = resp.errors.desc_actividad_acuerdo;
                        typeMessage = 'error';
                    }

                    var notification = new PNotify({
                        title: 'Información',
                        text: message,
                        type: typeMessage,
                        styling: 'bootstrap3'
                    });

                    notification.onshow = function() { setTimeout(notification.close, 15000) }
                }});

            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {

            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {

            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {

            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.val( this.model.get(this.parameters.attrField) );
            this.$editFieldTxt.trigger('autoresize');
        }
	});

})(jQuery, this, this.document);
