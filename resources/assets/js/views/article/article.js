/**
* Class ArticleView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleView = Backbone.View.extend({
        el: '#articles-content',
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);
        },

        /*
        * Render View Element
        */
        render: function () {
            // references to elements
            this.$articlesTable = this.$('#article-table');

            this.getArticle = this.$('#article_title');

            // get references to views
            this.referenceViews();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            var _this = this;

            this.gridArticles = this.$articlesTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('contenido.index') ),
                    data: function( data ) {
                        data.nombre_contenido = _this.getArticle.val();
                    }
                },
                columns: [
                    { data: 'nombre_contenido',   name: 'nombre_contenido' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        search: function(e) {
            e.preventDefault();

            this.gridArticles.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.getArticle.val('');
            this.gridArticles.ajax.reload();
        }

    });

})(jQuery, this, this.document);
