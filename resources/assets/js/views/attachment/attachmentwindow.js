/**
* Class AttachmentWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AttachmentWindow = Backbone.View.extend({

        el: '#modal-attachment-type',
        events: {
            'change #codigo_tipo_adjunto': 'onChangeTypeAttachment',
            'submit #form-attachment-type': 'onSubmit'
		},
        parameters: {
            template: _.template( ($('#attachment-type-modal-tpl').html() || '') ),
            codigo_tema_curso: '',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render', 'onReadyFile', 'onCompleteLoadFile');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );


            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Init attributes
            this.$formAttachmentType = this.$('#form-attachment-type');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.listenTo( this.model, 'request', this.loadSpinner );
        },

        /*
        * Render View Element
        */
        render: function() {

            this.setElement(this.el);

            var attributes = {};

            // extend attributes confirm window
            if( this.modal instanceof Backbone.Model ) _.extend(attributes, this.modal.toJSON(), this.parameters.dataFilter);

            // Change modal title and content
            this.$el.find('.content-modal').html(this.parameters.template);

            this.$el.modal("show");

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

		/**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$formAttachmentType );
        },

        /*
        * Value selected attachment type
        */
        onChangeTypeAttachment: function (e) {
            e.preventDefault();

            var optionChange = $(e.target).find('option:selected').val(),
                attachmentType = this.$el.find('#attachment-type');

            if(optionChange == 2 || optionChange == 4){
                var templateAttachmentVideo = _.template( ($('#attachment-type-video-tpl').html() || '') );
                attachmentType.html( templateAttachmentVideo );
            }

            if(optionChange == 1){
                var templateAttachmentFile = _.template( ($('#attachment-type-file-tpl').html() || '') );
                attachmentType.html( templateAttachmentFile );
                this.$uploaderFile = this.$('#attachment-course-themes');

                // render uploader plugin
                this.renderUploaderFile();
            }
        },

        // ==============================================
		//           start attachment uploader
		// ==============================================
		/**
		* render files uploader
		*/
		renderUploaderFile: function () {
			var _this = this;

			this.$uploaderFile.fineUploader({
				debug: false,
				template: 'qq-attachments-template',
				request: {
					inputName: 'file',
					endpoint: window.Misc.urlFull(Route.route('adjunto.index')),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content'),
                        'codigo_tema_curso': _this.parameters.codigo_tema_curso
					}
				},
				thumbnails: {
					placeholders: {
						waitingPath: window.Misc.urlFull('img/waiting-generic.png'),
						notAvailablePath: window.Misc.urlFull('img/not_available-generic.png')
					}
				},
				autoUpload: true,
				multiple: false,
				validation: {
					allowedExtensions: window._tp.inDocs,
					itemLimit: 0,
					stopOnFirstInvalidFile: false,
					sizeLimit: (8 * 1024) * 1024 // 8 MB = (8 * 1024) * 1024 bytes
				},
				// Events handlers
				callbacks: {
					onSubmitted: _this.onReadyFile,
					onComplete: this.onCompleteLoadFile,
                    onStatusChange: function (id, oldStatus, newStatus) {

                        if(newStatus == qq.status['UPLOAD_SUCCESSFUL']) {

                            window.setTimeout(function () {
                                var $itemFile = _this.$uploaderFile.fineUploader('getItemByFileId', id);
                                _this.itemWasLoaded( $itemFile, {'direccion_adjunto': direccion_adjunto} );
                            }, 500);
                        }
                    }
				},
				dragAndDrop: {
					extraDropzones: []
				},
                text: {
                    fileInputTitle: 'Carga un archivo',
                    failUpload: 'La carga falló',
                    paused: 'Pausado',
                    waitingForResponse: 'Procesando...'
                },
				showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});

            // add initial file
			if( !_.isEmpty(this.parameters.codigo_tema_curso) ) {
				this.$uploaderFile.fineUploader('addInitialFiles', [this.parameters.codigo_tema_curso]);
			}
		},

        /**
        * when the file is put over loader
        * @param Number id
        * @param String name
        */
        onReadyFile: function (id, name) {
        	this.ready();
        },

        /**
		* complete upload of file
		* @param Number id
		* @param Strinf name
		* @param Object resp
		*/
		onCompleteLoadFile: function (id, name, resp) {

			var $itemFile = this.$uploaderFile.fineUploader('getItemByFileId', id);
			this.$uploaderFile.fineUploader('setUuid', id, resp.uuid);
			this.itemWasLoaded($itemFile, resp);
            this.$('[name="direccion_adjunto"]').val(resp.direccion_adjunto);
		},

        /**
		* when item was loaded
        * @param $itemFile Element
        * @param fileObj Object
		*/
		itemWasLoaded: function ($itemFile, fileObj) {

			$itemFile.find('.preview-link').attr('href', fileObj.direccion_adjunto);
		},

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formAttachmentType );
            data['codigo_tema_curso'] = this.parameters.codigo_tema_curso;

            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal('hide');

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

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( _.extend({title:resp.message}, _this.configAlert) );

                        }else{
                            window.Misc.showAlertBox( _.extend({title:resp.errors}, _this.configAlert) );
                        }
                    }
                }
            });
        }
   });

})(jQuery, this, this.document);
