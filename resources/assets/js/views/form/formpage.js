/**
* Class FormPageListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormPageListView = Backbone.View.extend({
        el: '#content-pages',
        tagName: 'section',
        templateContentPages: _.template( ( $('#content-pages-tpl').html()  || '' ) ),
        templateBtnContentPages: _.template( ( $('#container-btn-pages-tpl').html()  || '' ) ),
        events: {
            'click .add-page': 'onAddPage',
            // 'click .add-question': 'onModalQuestion'
        },
        parameters: {
            data: {},
            pages: [],
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            // Intance new model
            this.PageModel = Backbone.Model.extend({ idAttribute: 'pagina_grupo_pregunta' }),
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();
            this.formQuestionModel = new app.FormQuestionModel();

            // Instance new collection
            this.formQuestionsList = new app.FormQuestionsList();
            // this.collection = new (Backbone.Collection.extend({
            // 	model: this.PageModel
            // }));

			// Events Listener
			this.listenTo( this.collection, 'add', this.addPage );
            this.listenTo( this.collection, 'reset', this.addPages );
            this.listenTo( this.collection, 'request', this.loadSpinner );
			this.listenTo( this.collection, 'sync', this.responseServer);

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        render: function () {
			this.$el.html( this.templateContentPages() );

            if(this.parameters.editable){
                this.$('.add-page-question-container').html( this.templateBtnContentPages() );
            }else{
                this.$('.add-page-question-container').remove();
            }

            // reference to elements
            this.$wrapperPage = this.$('.container-pages');

            this.referenceViews();
            // this.setData();

            return this;
        },

        // Render reference views
        referenceViews: function () {
            //
        },

        // Add one to one pages
        onAddPage: function () {
            var page = 0,
                listPage = 0,
                last = _.last(this.collection.pluck('pagina_grupo_pregunta'));

            if(!_.isUndefined(last)){
                listPage = last;
            }

            page = parseInt(listPage) + 1;
            this.collection.add({ pagina_grupo_pregunta: page });

            // DEBUG
            //console.log('formpage.js onAddPages collectionPage: ',this.collection.toJSON() );
        },

        // Init data
        // setData: function () {
        //     _.each(this.parameters.pages, function(groups, page) {
        //         var model = new this.PageModel(_.extend({ agrupaciones: _.sortBy(groups, 'codigo_grupo_pregunta_encuesta') }, {
        //             pagina_grupo_pregunta: page
        //         }));
        //         this.collection.add(model);
        //     }.bind(this));
        // },

        // Travel data for create view of pages
        addPage: function (pageModel) {
            var view = new app.FormPageItemView({
                model: pageModel,
                id: 'page-'+pageModel.get('pagina_grupo_pregunta'),
                className: 'page',
                collection: this.collection,
                parameters: _.extend({}, this.parameters)
                    // questions: this.model.get('preguntas'),
                    // codigo_encuesta: this.model.get('codigo_encuesta')

                // parameters: {
                //     data: _.extend({}, this.parameters.data, {
                //         questions: this.model.get('preguntas'),
                //         codigo_encuesta: this.model.get('codigo_encuesta')
                //     })
                // }
            });

            this.$wrapperPage.append( view.render().el );
        },

        // Add one to one pages
        addPages: function () {
            console.log('collectionPage: ', this.collection);
            this.$wrapperPage.html('');
            this.collection.forEach( this.addPage, this );
        },

        // Add new question
        // onModalQuestion: function (e) {
        //     e.preventDefault();
        //     e.stopPropagation();
        //
        //     this.modalQuestionForm = new app.QuestionFormWindow({
        //         model: this.formQuestionModel,
        //         collection: this.formQuestionsList,
        //         parameters: {
        //             template: _.template( ($('#form-options-question-tpl').html() || '') ),
        //             data: {
        //                 codigo_encuesta: this.model.get('codigo_encuesta'),
        //                 codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
        //             }
        //         }
        //     });
        //
        //     this.modalQuestionForm.render();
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
        }
    });

})(jQuery, this, this.document);
