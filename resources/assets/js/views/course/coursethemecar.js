/**
* Class CourseThemeCarView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.CourseThemeCarView = Backbone.View.extend({
		tagName: 'div',
        templateThemeCourse: _.template( ($('#item-theme-course-tpl').html() || '') ),
        templateConfirm: _.template( ($('#course-theme-delete-tpl').html() || '') ),
		events: {
            'click .active-theme': 'onModalConfirm',
            'click .inactive-theme': 'onModalConfirm',
            'click .attachment-accordion': 'onGetAttachment',
            'click .add-attachment-theme': 'onModalAttachment'
		},
		parameters: {
		   template: 'templateThemeCourse'
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

            // Collection attachments
            this.attachmentsList = new app.AttachmentList();

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
			this.listenTo( this.attachmentsList, 'add', this.addAttachment );
			this.listenTo( this.attachmentsList, 'reset', this.addAttachments );
		},

		// view render
		render : function () {
			var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            // Reference to elements
            this.$wrapperAttachment = this.$('.list-attachment-theme');

			return this;
		},

        /**
		* Render view comment by model
		* @param Object attachment Model instance
		*/
		addAttachment: function (attachment) {

            var view = new app.AttachmentItemView({
				model: attachment,
				parameters: {
					template: 'templateAttachment'
				}
			});

			this.$wrapperAttachment.find('tbody').append( view.render().el );
		},

        /**
		* Render all view Course of the collection
		*/
		addAttachments: function () {
			this.$wrapperAttachment.find('tbody').html('');
			this.attachmentsList.forEach( this.addAttachment, this );
		},

        /**
        * Remove item Agreement
        */
		onModalAttachment: function (e) {
			e.preventDefault();

            var _this = this;

            // Attachment model
            this.attachmentModel = new app.AttachmentModel();
            this.listenToOnce( this.attachmentModel, 'change:codigo_adjunto', function (model) {
                this.attachmentsList.add(model);
            });

            this.sendAttachment = new app.AttachmentWindow({
                model: this.attachmentModel,
                parameters: {
                    codigo_tema_curso: this.model.get('codigo_tema_curso')
                }
            });

            this.sendAttachment.render();
		},

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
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

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /*
        * Get collection from theme
        */
        onGetAttachment: function (e){
            e.preventDefault();

            var ariaExpanded = $(e.currentTarget).attr('aria-expanded');

            if( ariaExpanded == 'false' ){
                // Get Collection
                this.attachmentsList.fetch({
                    data: {themeCourse: this.model.get('codigo_tema_curso')},
                    reset: true
                });
            }

        }

	});

})(jQuery, this, this.document);
