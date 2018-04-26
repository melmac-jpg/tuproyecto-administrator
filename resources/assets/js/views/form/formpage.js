/**
* Class FormPageListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormPageListView = Backbone.View.extend({
        el: '#content-questions',
        // tagName: 'section',
        templatePage: _.template( ( $('#add-item-buttons-tpl').html()  || '' ) ),
        // templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            'click .add-page': 'onAddPage'
        },
        parameters: {
            data: {},
            groups: [],
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Init model
            this.PageModel = Backbone.Model.extend({ idAttribute: 'pagina_grupo_pregunta' }),
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            // Init collection
            this.formQuestionsList = new app.FormQuestionsList();
            this.pageList = new ( Backbone.Collection.extend({
            	model: this.PageModel
            }) );

			// Events Listener
            this.listenTo( this.pageList, 'reset', this.addPages );
			this.listenTo( this.pageList, 'add', this.addPage );
            this.listenTo( this.pageList, 'request', this.loadSpinner );
			this.listenTo( this.pageList, 'sync', this.responseServer);

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        render: function () {
            // var attributes = {};
            // attributes['page'] = 1;
			// attributes['page'] = this.parameters.data['page'];

			this.$el.html( this.templatePage() );
            this.referenceViews();
            return this;

            // this.$('.add-actions-container').html( this.templateActions() );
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
            this.onData();
        },

        // Init data
        onData: function () {
            var data = '',
            _this = this,
            validation = {add: false},
            pages = _.groupBy(this.model.get('agrupaciones'), function(page){ return page.pagina_grupo_pregunta; });

            _.each(pages, function(groups, page){
                var model = new _this.PageModel({pagina_grupo_pregunta: page});
                _this.addPage(model, _.sortBy(groups, 'codigo_grupo_pregunta_encuesta'), validation);
                _this.pageList.add(model, {silent: true});
            });
        },

        // Render reference views
        referenceViews: function () {
            this.$wrapperPage = this.$('.add-item-page');
        },

        // Add one to one pages
        onAddPage: function () {
            var page = 0,
                listPage = 0,
                last = _.last(this.pageList.pluck('pagina_grupo_pregunta'));

            if(!_.isUndefined(last)){
                listPage = last;
            }

            page = parseInt(listPage) + 1;
            this.pageList.add({ pagina_grupo_pregunta: page });
        },

        // Travel data for create view of pages
        addPage: function (page, groups, validation) {
            var view = new app.FormPageItemView({
                    model: page,
                    parameters: {
                        data: {
                            groups: groups,
                            questions: this.model.get('preguntas'),
                            codigo_encuesta: this.model.get('codigo_encuesta'),
                            version: $('#codigo_version_encuesta').find('option:selected').val()
                        }
                    }
                });

            this.$wrapperPage.append( view.render().el );
        },

        // Add one to one pages
        addPages: function () {
            this.$wrapperPage.html('');
            this.pageList.forEach( this.addPage, this );
        },

        // Add one group
        // addGroup: function (group) {
        //     var list = _.where(this.parameters.data['questions'], {codigo_grupo_pregunta_encuesta: group.get('codigo_grupo_pregunta_encuesta')}),
        //         view = new app.FormGroupView({
    	// 			model: group,
        //             collection: this.formQuestionsList,
        //             parameters: {
        //                 data: {
        //                     version: this.parameters.data['version']
        //                 }
        //             }
    	// 		});
        //
        //     this.$wrapperGroups.append( view.render().el );
        //
        //     this.formQuestionsList.set(list, {reset: true});
        // },
        //
        // // Add collection group
        // addGroups: function () {
        //     this.$wrapperGroups.html('');
        //     this.collection.forEach( this.addGroup, this );
        // },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        // Open modal view
        onAddGroup: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.listenToOnce( this.formQuestionGroupModel, 'change:pagina_grupo_pregunta', function (model) {
                this.collection.add(model);
            });

            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                parameters: {
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.parameters.data['codigo_encuesta'],
                        pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')
                    },
                    title: 'Agregar grupo'
                }
            });

            this.modalFormGroup.render();

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.formQuestionGroupModel,
                formCreate: this.$formModal,
                nameField: "nombre_grupo_pregunta_encuesta",
                minHeight: 50,
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('title-question-group'));

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.formQuestionGroupModel,
                formCreate: this.$formModal,
                nameField: "desc_grupo_pregunta_encuesta",
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('description-question-group'));
        }
    });

})(jQuery, this, this.document);
