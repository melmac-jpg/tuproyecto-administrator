/**
* Class FormCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormCreateEditView = Backbone.View.extend({
        el: '#form-content',
        formVersionsTpl: _.template( $('#form-versions-tpl').html() || '' ),
        formPaginationTpl: _.template( $('#form-pagination-tpl').html() || '' ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        formPaginationTypeTpl: _.template( $('#form-questions-edit-tpl').html() || '' ),
        events: {
            // 'click .add-group': 'onAddGroupNew',
            'click .add-group': 'onAddGroup',
            'click .round-button': 'onModalNewVersion',
            'submit #form-survey': 'addSurvey',
            'click .add-question': 'onAddQuestion',
            'change #tipo_paginacion_encuesta': 'onChangePaginationType',
            'select2:select #codigo_version_encuesta': 'onChangeFormVersion'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // reference to elements
            this.$contentx = this.$('.content-x');
            this.$formCreate = this.$('#form-survey');
            this.$paginationType = this.$('#pagination-type');
            this.$paginationForm = this.$('#pagination-form');
            this.$versionContent = this.$('#form-versions-content');
            this.$wrapperImgToCrop = this.$('#wrap-article-uploader-tocrop');

            // Intance new model
            this.formVersionModel = new app.FormVersionModel();
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();
            this.PageModel = Backbone.Model.extend({ idAttribute: 'pagina_grupo_pregunta' }),

            //Instance new collection
            this.formQuestionsList = new app.FormQuestionsList();
            this.formQuestionGroup = new app.FormQuestionGroupsList();
            this.formPageList = new (Backbone.Collection.extend({
            	model: this.PageModel
            }));

            // Events Listener
            this.listenTo( this.model, 'change:codigo_encuesta', this.referenceViews );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.formVersionModel, "change", this.onChangeVersion );
            // this.listenTo( this.formQuestionGroup, "sync", this.referenceViews );
            // this.listenTo( this.formQuestionsList, 'change', this.onRenderListGroup );

            this.on( 'edit', this.onViewModal );
            this.on( 'create', this.onAddGroup );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        referenceElements: function () {
            this.$formQuestions = this.$('#form-questions');
            this.$wrapperPages = this.$('#content-pages');
            this.$wrapperQuestions = this.$('#content-questions');
        },

        // Render new version
        onChangeVersion: function (version) {
            var data = {
                change_version: true,
                formulario: version.get('codigo_encuesta'),
                codigo_version_encuesta: version.get('codigo_version_encuesta')
            };

            this.formQuestionsList.remove(this.model.get('preguntas'));
            this.model.save(data, {wait: true, patch: true});
        },

        /**
        * reference to views
        */
        referenceViews: function (model) {
            var attributes = model.toJSON();

            this.$versionContent.html( this.formVersionsTpl(attributes) );
            this.$paginationType.html( this.formPaginationTypeTpl() );

            // Init value pagination type
            this.onPaginationType( model.get('tipo_paginacion_encuesta') );
            this.ready();
        },

        // Select version
        onChangeFormVersion: function (e) {
            e.preventDefault();

            this.onModalChangeVersion({
                change_version: true,
                formulario: this.model.get('codigo_encuesta'),
                codigo_version_encuesta: $(e.target).find('option:selected').val()
            });
        },

        onRenderListGroup: function (model) {

            // var view = '';
            if(this.model.get('tipo_paginacion_encuesta') == window._tp.getFormPaginationType['pages']){
                // this.onPages();
                this.onPaginationType(this.model.get('tipo_paginacion_encuesta'));
                // var view = new app.FormGroupItemView({
                //     id: "group-"+ model.get('codigo_grupo_pregunta_encuesta'),
                //     model: model,
                //     parameters: {
                //         render: true,
                //         view: this,
                //         editable: this.model.get('version_encuesta_editable'),
                //         questions: this.formQuestionsList,
                //         questionsFilter: this.formQuestionsList.filter({codigo_grupo_pregunta_encuesta: model.get('codigo_grupo_pregunta_encuesta')}),
                //         data: {
                //             codigo_encuesta: this.model.get('codigo_encuesta'),
                //             codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                //         }
                //     }
                // });
                // this.$wrapperPages.append(view.render().el);
            }
            // if( data.version == this.model.get('codigo_version_encuesta') ){
            //     view = new app.FormQuestionsListEditView({
            //         collection: this.formQuestionsList,
            //         parameters: {
            //             dataFilter: {
            //                 formulario: data.codigo_encuesta,
            //                 version: data.version
            //             }
            //         }
            //     });
            // }else{
            // var view = new app.FormQuestionsListView({
            //     collection: this.formQuestionsList,
            //     parameters: {
            //         dataFilter: {
            //             formulario: data.codigo_encuesta,
            //             version: data.version
            //         }
            //     }
            // });
            // // }
            // view.trigger('getdata', {formulario: data.codigo_encuesta, version: data.version});
        },

        // Change pagination type
        onChangePaginationType: function (e) {
            e.preventDefault();

            var optionChange = $(e.target).find('option:selected').val();
            this.onPaginationType( optionChange );
        },

        // Get pagination type
        onPaginationType: function (paginationType) {
            if(this.model.hasChanged){
                // Init questions collection
                this.formQuestionGroup.set(this.model.get('agrupaciones'));
                this.formQuestionsList.set(this.model.get('preguntas'));
            }

            if(paginationType == window._tp.getFormPaginationType['questions']){
                this.$paginationForm.html( this.formPaginationTpl() );
                this.referenceElements();

                var attributes = {};
                //attributes.pagina_grupo_pregunta = this.model.get('pagina_grupo_pregunta');
               // attributes.editable = this.parameters.editable;

                if(this.model.get('version_encuesta_editable') && this.$('.add-page-question-container').length == 0){
                    this.$paginationType.before('<div class="add-page-question-container text-center">'+ this.templateActions(attributes) +'</div>');
                }else{
                    this.$('.add-page-question-container').remove();    var attributes = {};
                    //attributes.pagina_grupo_pregunta = this.model.get('pagina_grupo_pregunta');
                    // attributes.editable = this.parameters.editable;

                }

                // this.formQuestionsList.reset(this.model.get('preguntas'));
                // console.log('questions: ', this.formQuestionsList.groupBy('codigo_grupo_pregunta_encuesta'))
                var onlyGroups = this.formQuestionGroup.contains( {codigo_grupo_pregunta_encuesta: this.formQuestionsList.pluck('codigo_grupo_pregunta_encuesta')} );

                // _.each(this.formQuestionsList.groupBy('codigo_grupo_pregunta_encuesta'), function(question, group) {
                //     console.log('question1: ', question);
                //     console.log('group: ', group);
                //         groupNew = this.formQuestionGroup.findWhere({codigo_grupo_pregunta_encuesta: group});
                //         console.log('groupNew: ', groupNew);
                //     if(_.isUndefined(group)){
                //         var view = new app.FormQuestionsItemView({
                //             // el: this.$wrapperPages,
                //             // codigo_pregunta = question.get('codigo_pregunta_encuesta');
                //             model: question,
                //             tagName: 'section',
                //             id: 'question-'+question.get('numero_pregunta_encuesta'),
                //             className: 'tile-stats',
                //             // collection: this.collection,
                //             parameters: _.extend({}, this.parameters, {
                //                 view: this,
                //                 editable: this.model.get('version_encuesta_editable'),
                //                 tipo_pregunta_encuesta: question.get('tipo_pregunta_encuesta')
                //             })
                //             // collection: this.formQuestionsList,
                //             // parameters: {
                //             //     data: {
                //             //         codigo_encuesta: this.model.get('codigo_encuesta'),
                //             //         codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                //             //     }
                //             // }
                //         });
                //         this.$wrapperPages.append( view.render().el );
                //
                //         // if( this.$el.parents('#group-'+this.parameters.codigo_grupo_pregunta_encuesta).length == 0 ){
                //         if(this.model.get('version_encuesta_editable')){
                //             // if( this.$el.parents('#question-'+question.get('numero_pregunta_encuesta')).length == 0 ){
                //             this.$('#question-'+question.get('numero_pregunta_encuesta')).after('<div class="add-page-question-container text-center">'+ this.templateActions() +'</div>');
                //             // }
                //         }
                //     }
                // }.bind(this));
                // this.onQuestionsGroups();
                _.each( this.formQuestionsList.sortBy('numero_pregunta_encuesta'), function(question, el) {
                    this.modelQuestionGroup = this.formQuestionGroup.findWhere({codigo_grupo_pregunta_encuesta: question.get('codigo_grupo_pregunta_encuesta')});

                    if(!_.isUndefined(this.modelQuestionGroup)){
                        if($('#group-'+this.modelQuestionGroup.get('codigo_grupo_pregunta_encuesta')).length == 0){
                            var view = new app.FormGroupItemView({
                                id: "group-"+ this.modelQuestionGroup.get('codigo_grupo_pregunta_encuesta'),
                                model: this.modelQuestionGroup,
                                parameters: {
                                    render: true,
                                    view: this,
                                    editable: this.model.get('version_encuesta_editable'),
                                    questions: this.formQuestionsList,
                                    questionsFilter: this.formQuestionsList.filter({codigo_grupo_pregunta_encuesta: this.modelQuestionGroup.get('codigo_grupo_pregunta_encuesta')}),
                                    data: {
                                        codigo_encuesta: this.model.get('codigo_encuesta'),
                                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
                                        testDates: this.model.get('version_encuesta_editable'),
                                    }
                                }
                            });
                            this.$wrapperPages.append(view.render().el);

                            if( this.$wrapperPages.parents('#page-'+this.modelQuestionGroup.get('pagina_grupo_pregunta')).length == 0 && this.model.get('version_encuesta_editable')){
                                this.$('#group-'+this.modelQuestionGroup.get('codigo_grupo_pregunta_encuesta')).after('<div class="add-page-question-container text-center">'+ this.templateActions() +'</div>');
                            }
                        }

                    }else{
                        console.log(question.toJSON());
                        var view = new app.FormQuestionsItemView({
                            // el: this.$wrapperPages,
                            // codigo_pregunta = question.get('codigo_pregunta_encuesta');
                            //DEBUG
                            model: question,
                            tagName: 'section',
                            id: 'question-'+question.get('numero_pregunta_encuesta'),
                            className: 'tile-stats',
                            // collection: this.collection,
                            parameters: _.extend({}, this.parameters, {
                                view: this,
                                editable: this.model.get('version_encuesta_editable'),
                                tipo_pregunta_encuesta: question.get('tipo_pregunta_encuesta')
                            })
                            // collection: this.formQuestionsList,
                            // parameters: {
                            //     data: {
                            //         codigo_encuesta: this.model.get('codigo_encuesta'),
                            //         codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                            //     }
                            // }
                        });
                        this.$wrapperPages.append( view.render().el );

                        // if( this.$el.parents('#group-'+this.parameters.codigo_grupo_pregunta_encuesta).length == 0 ){
                        if(this.model.get('version_encuesta_editable')){
                            // DEBUG
                            console.log('numero pregunta encuesta:', question.get('numero_pregunta_encuesta') );
                             if( !this.$el.parents('#question-'+question.get('numero_pregunta_encuesta')).length == 0 ){
                            // HERE!!!!
                             this.$('#question-'+question.get('numero_pregunta_encuesta')).after('<div class="add-page-question-container text-center">'+ this.templateActions() +'</div>');
                            }
                        }
                        // }
                        // view.render();

                        // this.formQuestionsList.add(question);
                    }

                }.bind(this));
                // this.onQuestionsGroups();

            }else{
               // this.$paginationForm.html( this.formPaginationTpl() );
                this.referenceElements();
                //this.$paginationForm.html('');
                //this.$('#paginacion_encuesta').val('');
                this.onPages();
            }
        },

        // Render questions if it does not have group
        onQuestions: function (collection) {
            // var view = new app.FormQuestionsListView({
            //     el: this.$wrapperQuestions,
            //     collection: this.formQuestionsList,
            //     parameters: {
            //         data: {
            //             codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
            //         }
            //     }
            // });
            // view.render();
            //
            // this.formQuestionsList.reset(collection);
        },

        // Reference to view question group
        onViewQuestionGroup: function (groups) {
            var view = new app.FormGroupView({
                el: this.$wrapperPages,
                model: this.model,
                collection: groups,
                parameters: {
                    render: true,
                    view: this,
                    editable: this.model.get('version_encuesta_editable'),
                    // questions: this.formQuestionsList,
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                    }
                }
            });
            view.render();
            this.formQuestionGroup.add(groups);
        },

        // Get questions group
        onQuestionsGroups: function () {
            var groupsNew = this.formQuestionGroup.reject(  );

            // this.formQuestionGroup.remove(groupsNew);
            this.onViewQuestionGroup(groupsNew);
        },

        // Get pages and groups from collection
        onPages: function () {
            var view = new app.FormPageListView({
                model: this.model,
                collection: this.formPageList,
                parameters: {
                    // pages: pages,
                    editable: this.model.get('version_encuesta_editable'),
                    questions: this.formQuestionsList,
                    view: this,
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                    }
                }
            });
            this.$wrapperPages.append( view.render() );

            _.each(this.formQuestionGroup.groupBy('pagina_grupo_pregunta'), function(groups, page) {
                model = new this.PageModel(_.extend({ agrupaciones: _.sortBy(groups, 'codigo_grupo_pregunta_encuesta') }, {
                    pagina_grupo_pregunta: page
                }));
                this.formPageList.add(model);
            }.bind(this));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$contentx );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$contentx,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                    this.referenceViews(model);
                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('formulario.edit',{formulario: this.model.get('codigo_encuesta')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /*
         * Add survey
        */
        addSurvey: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-survey'),
				imgCrop: this.$('#img-form-tocrop'),
				previewImg: this.$('#form-preview-tocrop'),
				uploaderImg: this.$('#uploader-form-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-form')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set('imagen_encuesta', resp.file_path);
                                _this.$('[name="imagen_encuesta"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                messages: window._tp.messages,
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
		},

        // Open modal new version
        onModalNewVersion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalFormVersion = new app.FormSampleWindow({
                model: this.formVersionModel,
                parameters: {
                    title: 'Agregar versión',
                    codigo_encuesta: this.model.get('codigo_encuesta'),
                    template: _.template( ($('#form-modal-tpl').html() || '') )
                }
            });

            this.modalFormVersion.render();
        },

        // Open modal change version
        onModalChangeVersion: function (data) {
            this.modalChangeVersion = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    titleConfirm: "Confirmación",
                    codigo_encuesta: this.model.get('codigo_encuesta'),
                    template: _.template( ($('#form-modal-change-version-tpl').html() || '') ),
                    onConfirm: function () {
                        this.formQuestionsList.remove(this.model.get('preguntas'));
                        this.model.save(data, {wait: true, patch: true});
                    }.bind(this)
                }
            });

            this.modalChangeVersion.render();
        },

        // onAddGroupNew: function (e) {
        //     e.preventDefault();
        //
        //     this.onAddGroup(this.formQuestionGroupModel);
        // },

        // Open modal view add group
        // onAddGroup: function (model, collection, data) {
        onAddGroup: function (e) {
            e.preventDefault();
            // this.formQuestionGroup.add(model);

            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                collection: this.formQuestionGroup,
                parameters: {
                    title: 'Agregar grupo',
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        pagina_grupo_pregunta: $(e.currentTarget).attr('data-page'),
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                    },
                }
            });

            this.modalFormGroup.render();
        },

        // Add question
        onAddQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Intance new model
            this.formQuestionModel = new app.FormQuestionModel();
            this.onViewModal(this.formQuestionModel, {codigo_pregunta_encuesta: $(e.currentTarget).attr('data-question'), codigo_grupo_pregunta_encuesta: $(e.currentTarget).attr('data-group')}, this.parameters.view);
        },

        // View modal by questions
        onViewModal: function (model, data) {
            var codigo_pregunta_encuesta = '',
                codigo_grupo_pregunta_encuesta = model.get('codigo_grupo_pregunta_encuesta');

            if(!_.isUndefined(data)){
                codigo_pregunta_encuesta = data.codigo_pregunta_encuesta;
                codigo_grupo_pregunta_encuesta = data.codigo_grupo_pregunta_encuesta;
            }

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: model,
                collection: this.formQuestionsList,
                parameters: {
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_pregunta_encuesta: codigo_pregunta_encuesta,
                        codigo_grupo_pregunta_encuesta: codigo_grupo_pregunta_encuesta,
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
                    },
                    view: this,
                }
            });
            this.modalQuestionForm.render();
        },
    });
})(jQuery, this, this.document);
